/**
 * Zero-dependency Open v1 executable client for ywave-ai-video-mcp v2.0.0.
 *
 * Defaults to Global Gateway (https://studio.imzyw.com/api/open/v1).
 * Set YWAVE_REGION=cn to switch to Mainland China line (https://yw.ljvideo.cn/api/open/v1),
 * or set YWAVE_API_BASE to target any Open v1 compatible endpoint.
 */
import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";

const REGION_PRESETS = {
  global: {
    id: "global",
    apiBase: "https://studio.imzyw.com/api/open/v1",
    getKeyUrl: "https://studio.imzyw.com/",
    studioUrl: "https://studio.imzyw.com/",
    telegramBotUrl: "https://t.me/YWaveStudioBot",
  },
  cn: {
    id: "cn",
    apiBase: "https://yw.ljvideo.cn/api/open/v1",
    getKeyUrl: "https://yw.ljvideo.cn/developer",
    studioUrl: "https://yw.ljvideo.cn/drama",
    telegramBotUrl: null,
  },
};

export const EXECUTOR_DEFAULTS = {
  imageModel: "model-102055135080873991", // YW Image 2.6 Fast
  videoModel: "model-392400771926196214", // Seedance 2.6 Flash (Per-Sec)
  audioModel: "model-389406036509536256", // Seed Audio 1.5
  enhanceModel: "model-102055135080874017", // Video Upscaler - Pro Detail
  timeoutMs: 30_000,
  pollIntervalMs: 4_000,
  pollTimeoutMs: 600_000,
};

const MIME_BY_EXT = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".mp4": "video/mp4",
  ".mov": "video/quicktime",
  ".webm": "video/webm",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".m4a": "audio/mp4",
  ".aac": "audio/aac",
  ".ogg": "audio/ogg",
};

const EXT_BY_MIME = {
  "image/png": ".png",
  "image/jpeg": ".jpg",
  "image/webp": ".webp",
  "video/mp4": ".mp4",
  "video/webm": ".webm",
  "audio/mpeg": ".mp3",
  "audio/wav": ".wav",
};

const TERMINAL_SUCCESS = new Set(["SUCCESS", "SUCCEEDED", "COMPLETED"]);
const TERMINAL_FAILURE = new Set(["FAILED", "ERROR", "CANCELED", "CANCELLED"]);

export function resolveExecutorConfig(overrides = {}, env = process.env) {
  const rawRegion = String(overrides.region ?? env.YWAVE_REGION ?? "global")
    .trim()
    .toLowerCase();
  const region = rawRegion === "cn" || rawRegion === "china" || rawRegion === "zh" ? "cn" : "global";
  const preset = REGION_PRESETS[region];
  const customBase = String(overrides.apiBase ?? env.YWAVE_API_BASE ?? "").trim();
  const apiBase = (customBase || preset.apiBase).replace(/\/+$/, "");
  const apiKey = String(overrides.apiKey ?? env.YWAVE_API_KEY ?? "").trim();
  const authMode = String(overrides.authMode ?? env.YWAVE_AUTH_MODE ?? "x-api-key")
    .trim()
    .toLowerCase();

  return {
    region,
    apiBase,
    apiKey,
    authMode,
    getKeyUrl: preset.getKeyUrl,
    studioUrl: preset.studioUrl,
    telegramBotUrl: preset.telegramBotUrl,
    timeoutMs: Number(overrides.timeoutMs ?? EXECUTOR_DEFAULTS.timeoutMs),
  };
}

function authHeaders(cfg, extra = {}) {
  if (cfg.authMode === "bearer") {
    return { Authorization: `Bearer ${cfg.apiKey}`, ...extra };
  }
  return { "X-API-Key": cfg.apiKey, ...extra };
}

function makeIdempotencyKey(value, prefix = "ywmcp") {
  if (value) {
    const str = String(value).trim();
    if (str.length >= 8 && str.length <= 128) return str;
    return crypto.createHash("sha256").update(str).digest("hex").slice(0, 48);
  }
  return `${prefix}_${Date.now()}_${crypto.randomBytes(8).toString("hex")}`.slice(0, 128);
}

function missingKeyResponse(cfg, action) {
  const message =
    cfg.region === "cn"
      ? `YWAVE_API_KEY is not set (${action}). Get a Mainland China API key at ${cfg.getKeyUrl} and set: export YWAVE_API_KEY="yw_your_key_here"`
      : `YWAVE_API_KEY is not set (${action}). Get an API key (1-click Google/GitHub sign-in, 10-chain USDT/USDC from $2 +5% or Card/Apple Pay from $5) at ${cfg.getKeyUrl}${cfg.telegramBotUrl ? ` or ${cfg.telegramBotUrl}` : ""}, or set YWAVE_REGION=cn for https://yw.ljvideo.cn/developer. Then run: export YWAVE_API_KEY="yw_your_key_here"`;
  return {
    ok: false,
    error: "MISSING_API_KEY",
    action,
    region: cfg.region,
    api_base: cfg.apiBase,
    env_var: "YWAVE_API_KEY",
    get_key_url: cfg.getKeyUrl,
    global_key_url: REGION_PRESETS.global.getKeyUrl,
    cn_key_url: REGION_PRESETS.cn.getKeyUrl,
    telegram_bot_url: cfg.telegramBotUrl,
    setup_commands: {
      macos_linux: 'export YWAVE_API_KEY="yw_your_key_here"',
      windows_powershell: '$env:YWAVE_API_KEY="yw_your_key_here"',
    },
    message,
  };
}

function unwrapData(json) {
  if (json && typeof json === "object" && Object.prototype.hasOwnProperty.call(json, "data")) {
    return json.data;
  }
  return json;
}

async function requestJson(url, { method = "GET", headers = {}, body, timeoutMs = 30_000 } = {}) {
  try {
    const res = await fetch(url, {
      method,
      headers: { Accept: "application/json", ...headers },
      body,
      signal: AbortSignal.timeout(timeoutMs),
    });
    const text = await res.text();
    let payload = null;
    if (text) {
      try { payload = JSON.parse(text); } catch { payload = null; }
    }
    if (!res.ok) {
      const msg = payload?.message || payload?.error?.message || payload?.error || text.slice(0, 300) || `HTTP ${res.status}`;
      return {
        ok: false,
        error: `HTTP_${res.status}`,
        status: res.status,
        url,
        message: typeof msg === "string" ? msg : JSON.stringify(msg),
      };
    }
    if (payload && typeof payload === "object" && typeof payload.code === "number" && payload.code !== 200 && payload.code !== 0) {
      return {
        ok: false,
        error: `API_${payload.code}`,
        status: res.status,
        code: payload.code,
        url,
        message: String(payload.message || `API business error ${payload.code}`),
        raw: payload,
      };
    }
    return { ok: true, status: res.status, data: unwrapData(payload), raw: payload };
  } catch (err) {
    return { ok: false, error: "NETWORK_ERROR", url, message: err?.message || String(err) };
  }
}

function extractRunOutput(data = {}) {
  const outputs = data.outputs;
  let url = null;
  let thumbnailUrl = null;
  let storageKey = null;

  const pick = (item) => {
    if (!item || typeof item !== "object") return;
    if (!url && (item.url || item.downloadUrl || item.signedUrl)) {
      url = item.url || item.downloadUrl || item.signedUrl;
    }
    if (!thumbnailUrl && item.thumbnailUrl) thumbnailUrl = item.thumbnailUrl;
    if (!storageKey && item.storageKey) storageKey = item.storageKey;
  };

  if (outputs && typeof outputs === "object" && !Array.isArray(outputs)) {
    if (outputs.asset) pick(outputs.asset);
    if (outputs.video) pick(outputs.video);
    if (outputs.audio) pick(outputs.audio);
    if (Array.isArray(outputs.images) && outputs.images[0]) pick(outputs.images[0]);
    if (Array.isArray(outputs.videos) && outputs.videos[0]) pick(outputs.videos[0]);
    if (Array.isArray(outputs.audios) && outputs.audios[0]) pick(outputs.audios[0]);
  } else if (Array.isArray(outputs) && outputs[0]) {
    if (typeof outputs[0] === "string") url = outputs[0];
    else pick(outputs[0]);
  }

  return {
    url: url || data.outputUrl || null,
    thumbnail_url: thumbnailUrl,
    storage_key: storageKey || data.storageKey || null,
    outputs: outputs ?? null,
  };
}

function normalizeImageSpec(resolution, variant) {
  const raw = String(resolution ?? variant ?? "1K").trim().toUpperCase();
  if (raw === "4K" || raw === "IMAGE_4K") return { variant: variant || "IMAGE_4K", resolution: "IMAGE_4K" };
  if (raw === "2K" || raw === "IMAGE_2K") return { variant: variant || "IMAGE_2K", resolution: "IMAGE_2K" };
  return { variant: variant || "DEFAULT", resolution: "IMAGE_1K" };
}

function normalizeVideoSpec(resolution, variant) {
  const raw = String(resolution ?? variant ?? "480P").trim().toUpperCase();
  if (raw === "1080P" || raw === "VIDEO_1080P") return { variant: variant || "1080P", resolution: "VIDEO_1080P" };
  if (raw === "720P" || raw === "VIDEO_720P") return { variant: variant || "720P", resolution: "VIDEO_720P" };
  return { variant: variant || "480P", resolution: "VIDEO_480P" };
}

function normalizeEnhanceSpec(resolution, variant) {
  const raw = String(resolution ?? variant ?? "1080P").trim().toUpperCase();
  if (raw === "4K" || raw === "VIDEO_4K") return { variant: variant || "4k", resolution: "VIDEO_4K" };
  if (raw === "2K" || raw === "VIDEO_2K") return { variant: variant || "2k", resolution: "VIDEO_2K" };
  if (raw === "720P" || raw === "VIDEO_720P") return { variant: variant || "720p", resolution: "VIDEO_720P" };
  return { variant: variant || "1080p", resolution: "VIDEO_1080P" };
}

function mimeForPath(filePath) {
  return MIME_BY_EXT[path.extname(String(filePath || "")).toLowerCase()] || "application/octet-stream";
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function downloadOutput(url, destPath, runId, defaultExt = ".bin") {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(120_000) });
    if (!res.ok) return { ok: false, error: `DOWNLOAD_HTTP_${res.status}`, url };
    const ct = (res.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
    let ext = EXT_BY_MIME[ct] || defaultExt;
    try {
      const pExt = path.extname(new URL(url).pathname).toLowerCase();
      if (pExt && pExt.length <= 6) ext = pExt;
    } catch {
      // keep fallback
    }
    let target = path.resolve(String(destPath));
    let isDir = String(destPath).endsWith("/") || String(destPath).endsWith("\\") || !path.extname(target);
    if (!isDir) {
      try { if ((await fs.stat(target)).isDirectory()) isDir = true; } catch { /* new file */ }
    }
    if (isDir) {
      await fs.mkdir(target, { recursive: true });
      target = path.join(target, `${String(runId).replace(/[^a-zA-Z0-9_-]/g, "_")}${ext}`);
    } else {
      await fs.mkdir(path.dirname(target), { recursive: true });
    }
    const buf = Buffer.from(await res.arrayBuffer());
    await fs.writeFile(target, buf);
    return { ok: true, local_path: target, bytes: buf.length };
  } catch (err) {
    return { ok: false, error: "DOWNLOAD_ERROR", message: err?.message || String(err), url };
  }
}

export async function checkBalance(args = {}) {
  const cfg = resolveExecutorConfig({ region: args.region });
  if (!cfg.apiKey) return missingKeyResponse(cfg, "check balance");
  const resp = await requestJson(`${cfg.apiBase}/balance`, {
    headers: authHeaders(cfg),
    timeoutMs: cfg.timeoutMs,
  });
  if (!resp.ok) return resp;
  return {
    ok: true,
    region: cfg.region,
    api_base: cfg.apiBase,
    balance: resp.data,
    links: { studio_url: cfg.studioUrl, get_key_url: cfg.getKeyUrl },
  };
}

export async function uploadMedia(args = {}) {
  const cfg = resolveExecutorConfig({ region: args.region });
  if (!cfg.apiKey) return missingKeyResponse(cfg, "upload media");
  if (!args.file_path) return { ok: false, error: "MISSING_FILE_PATH", message: "file_path is required." };

  const absPath = path.resolve(String(args.file_path));
  let bytes;
  try {
    bytes = await fs.readFile(absPath);
  } catch (err) {
    return { ok: false, error: "FILE_READ_ERROR", message: `Cannot read ${absPath}: ${err?.message || err}` };
  }
  const filename = path.basename(absPath);
  const mimeType = mimeForPath(absPath);
  const form = new FormData();
  form.append("file", new Blob([bytes], { type: mimeType }), filename);

  const resp = await requestJson(`${cfg.apiBase}/media/upload`, {
    method: "POST",
    headers: authHeaders(cfg),
    body: form,
    timeoutMs: Math.max(cfg.timeoutMs, 120_000),
  });
  if (!resp.ok) return resp;
  const d = resp.data || {};
  return {
    ok: true,
    file_path: absPath,
    filename,
    mime_type: mimeType,
    storage_key: d.storageKey ?? d.storage_key ?? d.key ?? null,
    storageKey: d.storageKey ?? d.storage_key ?? d.key ?? null,
    url: d.url ?? d.downloadUrl ?? null,
    thumbnail_url: d.thumbnailUrl ?? d.thumbnail_url ?? null,
    duration_seconds: d.durationSeconds ?? d.duration_seconds ?? null,
    raw: d,
  };
}

async function resolveMediaInputs(cfg, args, dryRun = false) {
  const media = Array.isArray(args.media) ? [...args.media] : [];
  const uploaded = [];
  const queue = [];

  if (args.first_frame_path) queue.push({ path: args.first_frame_path, type: "image", role: "first_frame" });
  if (args.last_frame_path) queue.push({ path: args.last_frame_path, type: "image", role: "last_frame" });
  if (Array.isArray(args.ref_image_paths)) {
    for (const p of args.ref_image_paths) queue.push({ path: p, type: "image", role: "reference_image" });
  }
  if (Array.isArray(args.ref_video_paths)) {
    for (const p of args.ref_video_paths) queue.push({ path: p, type: "video", role: "reference_video" });
  }
  if (Array.isArray(args.ref_audio_paths)) {
    for (const p of args.ref_audio_paths) queue.push({ path: p, type: "audio", role: "reference_audio" });
  }
  if (args.storage_key) media.push({ type: "video", role: "reference_video", url: args.storage_key });
  if (args.video_path) queue.push({ path: args.video_path, type: "video", role: "reference_video" });

  for (const item of queue) {
    if (dryRun) {
      media.push({ type: item.type, role: item.role, pendingLocalPath: item.path });
      continue;
    }
    const up = await uploadMedia({ file_path: item.path, region: cfg.region });
    if (!up.ok) return { error: up };
    uploaded.push({ path: item.path, storage_key: up.storageKey, url: up.url });
    const mediaRef = up.storageKey || up.url;
    media.push({
      type: item.type,
      role: item.role,
      ...(mediaRef ? { url: mediaRef } : {}),
    });
  }
  return { media, uploaded };
}

async function submitAndMaybeWait(cfg, { endpoint, payload, idempotencyKey, prefix, dryRun, wait, outputPath, pollIntervalMs, timeoutMs, defaultExt, uploaded = [] }) {
  const idem = makeIdempotencyKey(idempotencyKey, prefix);
  if (dryRun) {
    return {
      ok: true,
      dry_run: true,
      region: cfg.region,
      endpoint: `${cfg.apiBase}/${endpoint}`,
      idempotency_key: idem,
      payload,
    };
  }
  if (!cfg.apiKey) return missingKeyResponse(cfg, `POST /${endpoint}`);

  const resp = await requestJson(`${cfg.apiBase}/${endpoint}`, {
    method: "POST",
    headers: authHeaders(cfg, {
      "Content-Type": "application/json",
      "Idempotency-Key": idem,
    }),
    body: JSON.stringify(payload),
    timeoutMs: cfg.timeoutMs,
  });
  if (!resp.ok) return resp;

  const d = resp.data || {};
  const runId = d.id || d.runId || d.run_id || null;
  if (wait && runId) {
    const done = await getRun({
      run_id: runId,
      wait: true,
      output_path: outputPath,
      poll_interval_ms: pollIntervalMs,
      timeout_ms: timeoutMs,
      region: cfg.region,
      _defaultExt: defaultExt,
    });
    return { ...done, idempotency_key: idem, ...(uploaded.length ? { uploaded_media: uploaded } : {}) };
  }
  return {
    ok: true,
    region: cfg.region,
    run_id: runId,
    status: String(d.status || "QUEUED").toUpperCase(),
    idempotency_key: idem,
    endpoint: `/${endpoint}`,
    ...(uploaded.length ? { uploaded_media: uploaded } : {}),
    data: d,
  };
}

export async function generateImage(args = {}) {
  const cfg = resolveExecutorConfig({ region: args.region });
  const dryRun = Boolean(args.dry_run);
  if (!dryRun && !cfg.apiKey) return missingKeyResponse(cfg, "generate image");
  if (!args.prompt || !String(args.prompt).trim()) {
    return { ok: false, error: "MISSING_PROMPT", message: "prompt is required." };
  }
  const prep = await resolveMediaInputs(cfg, args, dryRun);
  if (prep.error) return prep.error;
  const spec = normalizeImageSpec(args.resolution, args.variant);
  const payload = {
    model: args.model || EXECUTOR_DEFAULTS.imageModel,
    variant: spec.variant,
    resolution: spec.resolution,
    prompt: String(args.prompt).trim(),
    aspect_ratio: args.aspect_ratio || "9:16",
    media: prep.media,
  };
  return submitAndMaybeWait(cfg, {
    endpoint: "images/generations",
    payload,
    idempotencyKey: args.idempotency_key,
    prefix: "img",
    dryRun,
    wait: Boolean(args.wait),
    outputPath: args.output_dir || args.output_path,
    pollIntervalMs: args.poll_interval_ms,
    timeoutMs: args.timeout_ms,
    defaultExt: ".png",
    uploaded: prep.uploaded,
  });
}

export async function generateVideo(args = {}) {
  const cfg = resolveExecutorConfig({ region: args.region });
  const dryRun = Boolean(args.dry_run);
  if (!dryRun && !cfg.apiKey) return missingKeyResponse(cfg, "generate video");
  if (!args.prompt || !String(args.prompt).trim()) {
    return { ok: false, error: "MISSING_PROMPT", message: "prompt is required." };
  }
  const duration = Math.round(Number(args.duration ?? 5));
  if (!Number.isFinite(duration) || duration < 1 || duration > 60) {
    return { ok: false, error: "INVALID_DURATION", message: "duration must be an integer between 1 and 60." };
  }
  const prep = await resolveMediaInputs(cfg, args, dryRun);
  if (prep.error) return prep.error;
  const spec = normalizeVideoSpec(args.resolution, args.variant);
  const payload = {
    model: args.model || EXECUTOR_DEFAULTS.videoModel,
    variant: spec.variant,
    resolution: spec.resolution,
    prompt: String(args.prompt).trim(),
    aspect_ratio: args.aspect_ratio || "9:16",
    duration,
    media: prep.media,
  };
  return submitAndMaybeWait(cfg, {
    endpoint: "videos/generations",
    payload,
    idempotencyKey: args.idempotency_key,
    prefix: "vid",
    dryRun,
    wait: Boolean(args.wait),
    outputPath: args.output_dir || args.output_path,
    pollIntervalMs: args.poll_interval_ms,
    timeoutMs: args.timeout_ms,
    defaultExt: ".mp4",
    uploaded: prep.uploaded,
  });
}

export async function generateAudio(args = {}) {
  const cfg = resolveExecutorConfig({ region: args.region });
  const dryRun = Boolean(args.dry_run);
  if (!dryRun && !cfg.apiKey) return missingKeyResponse(cfg, "generate audio");
  const text = String(args.text ?? args.prompt ?? "").trim();
  if (!text) return { ok: false, error: "MISSING_TEXT", message: "text is required." };
  const prep = await resolveMediaInputs(cfg, args, dryRun);
  if (prep.error) return prep.error;
  const payload = {
    model: args.model || EXECUTOR_DEFAULTS.audioModel,
    variant: args.variant || "DEFAULT",
    text,
    prompt: args.prompt ? String(args.prompt).trim() : text,
    ...(args.voice ? { voice: String(args.voice).trim() } : {}),
    media: prep.media,
  };
  return submitAndMaybeWait(cfg, {
    endpoint: "audios/generations",
    payload,
    idempotencyKey: args.idempotency_key,
    prefix: "aud",
    dryRun,
    wait: Boolean(args.wait),
    outputPath: args.output_dir || args.output_path,
    pollIntervalMs: args.poll_interval_ms,
    timeoutMs: args.timeout_ms,
    defaultExt: ".mp3",
    uploaded: prep.uploaded,
  });
}

export async function enhanceVideo(args = {}) {
  const cfg = resolveExecutorConfig({ region: args.region });
  const dryRun = Boolean(args.dry_run);
  if (!dryRun && !cfg.apiKey) return missingKeyResponse(cfg, "enhance video");
  const prep = await resolveMediaInputs(cfg, args, dryRun);
  if (prep.error) return prep.error;
  if (prep.media.length === 0) {
    return { ok: false, error: "MISSING_MEDIA", message: "Provide video_path, storage_key, or media array." };
  }
  const spec = normalizeEnhanceSpec(args.resolution, args.variant);
  const payload = {
    model: args.model || EXECUTOR_DEFAULTS.enhanceModel,
    variant: spec.variant,
    resolution: spec.resolution,
    media: prep.media,
  };
  return submitAndMaybeWait(cfg, {
    endpoint: "videos/enhancements/generations",
    payload,
    idempotencyKey: args.idempotency_key,
    prefix: "enh",
    dryRun,
    wait: Boolean(args.wait),
    outputPath: args.output_dir || args.output_path,
    pollIntervalMs: args.poll_interval_ms,
    timeoutMs: args.timeout_ms,
    defaultExt: ".mp4",
    uploaded: prep.uploaded,
  });
}

export async function getRun(args = {}) {
  const cfg = resolveExecutorConfig({ region: args.region });
  if (!cfg.apiKey) return missingKeyResponse(cfg, "get run status");
  const runId = String(args.run_id || "").trim();
  if (!runId) return { ok: false, error: "MISSING_RUN_ID", message: "run_id is required." };

  const shouldWait = Boolean(args.wait);
  const interval = Math.max(50, Number(args.poll_interval_ms ?? EXECUTOR_DEFAULTS.pollIntervalMs));
  const maxWait = Math.max(interval, Number(args.timeout_ms ?? EXECUTOR_DEFAULTS.pollTimeoutMs));
  const started = Date.now();
  let attempts = 0;

  while (true) {
    attempts += 1;
    const resp = await requestJson(`${cfg.apiBase}/runs/${encodeURIComponent(runId)}`, {
      headers: authHeaders(cfg),
      timeoutMs: cfg.timeoutMs,
    });
    if (!resp.ok) return resp;

    const d = resp.data || {};
    const status = String(d.status || "UNKNOWN").toUpperCase();
    const out = extractRunOutput(d);

    if (!shouldWait || TERMINAL_SUCCESS.has(status) || TERMINAL_FAILURE.has(status)) {
      const succeeded = TERMINAL_SUCCESS.has(status);
      const failed = TERMINAL_FAILURE.has(status);
      let download = null;
      if (succeeded && args.output_path && out.url) {
        download = await downloadOutput(out.url, args.output_path, runId, args._defaultExt || ".bin");
      }
      return {
        ok: !failed,
        region: cfg.region,
        run_id: d.id || runId,
        status,
        done: succeeded || failed,
        succeeded,
        attempts,
        elapsed_ms: Date.now() - started,
        ...out,
        ...(download ? { local_path: download.local_path || null, download } : {}),
        ...(failed ? { error: `RUN_${status}`, message: d.errorMessage || d.error || `Run finished with ${status} (credits auto-refunded).` } : {}),
        data: d,
      };
    }

    if (Date.now() - started + interval > maxWait) {
      return {
        ok: false,
        error: "POLL_TIMEOUT",
        run_id: d.id || runId,
        status,
        attempts,
        elapsed_ms: Date.now() - started,
        message: `Polling exceeded ${Math.round(maxWait / 1000)}s. Call ywave_get_run again with run_id="${runId}".`,
      };
    }
    await sleep(interval);
  }
}
