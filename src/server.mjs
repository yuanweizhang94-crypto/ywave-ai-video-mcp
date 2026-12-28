#!/usr/bin/env node
/**
 * YWave AI Video MCP Server (Zero-dependency Node.js ESM, MCP stdio JSON-RPC 2.0)
 *
 * Synced 2026-12-28 with unified global gateway:
 *   REST API:         https://studio.imzyw.com/api/open/v1
 *   Live 12h Health:  https://studio.imzyw.com/api/public/models
 */
import {
  PLATFORM_INFO,
  SNAPSHOT_DATE,
  VERIFIED_MODELS,
  compareAiVideoPricing,
  estimateShortDramaBudget,
  formatCredits,
  microToNumber,
} from "./pricing-data.mjs";
import { generateApiSnippet } from "./snippets.mjs";

const SERVER_NAME = "ywave-ai-video-mcp";
const SERVER_VERSION = "1.3.0";
const SUPPORTED_PROTOCOL_VERSIONS = ["2025-06-18", "2025-03-26", "2024-11-05"];
const DEFAULT_PROTOCOL_VERSION = "2024-11-05";
const LIVE_CATALOG_TIMEOUT_MS = 6000;

const TOOLS = [
  {
    name: "compare_ai_video_pricing",
    description:
      "Compare live YWave credit pricing (synced 2026-12-28 from https://studio.imzyw.com/api/public/models) across Seedance 2.6 Flash ($0.037–$0.044/s, save 75%–80% vs Western APIs), Seedance 2.6 Pro Saver, HappyWan (Promo & Per-Sec, 2–45s), PixVerse V7 (60s), Kling 4.5 (4–45s), and Seedance 2.5.",
    inputSchema: {
      type: "object",
      properties: {
        duration_seconds: { type: "integer", minimum: 1, maximum: 180, default: 15, description: "Target clip duration in seconds." },
        resolution: { type: "string", enum: ["480P", "720P", "1080P"], default: "720P", description: "Target video resolution tier." },
        family: { type: "string", enum: ["all", "seedance-2.6", "happywan", "pixverse-v7", "kling-4.5", "seedance-2.5"], default: "all", description: "Optional model family filter." },
        pack: { type: "string", enum: ["studio", "creator", "starter"], default: "studio", description: "Prepaid credit pack for USD conversion." },
        include_reference_video: { type: "boolean", default: false, description: "When true, only include models that accept reference video input." },
        exclude_volatile: { type: "boolean", default: false, description: "When true, exclude flash promo pools marked volatilePool=true." },
      },
    },
  },
  {
    name: "estimate_short_drama_budget",
    description:
      "Estimate total credits & USD budget for an AI short drama, ad batch, or multi-episode series using optimal YWave video routes (splitting long shots if needed) plus optional YW Image 2.6 Fast or Nano Banana 3 keyframes and retake multiplier.",
    inputSchema: {
      type: "object",
      properties: {
        episode_count: { type: "integer", minimum: 1, maximum: 1000, default: 10 },
        episode_duration_seconds: { type: "integer", minimum: 4, maximum: 3600, default: 60 },
        shots_per_episode: { type: "integer", minimum: 1, maximum: 200, default: 4 },
        keyframes_per_shot: { type: "integer", minimum: 0, maximum: 20, default: 1 },
        retake_factor: { type: "number", minimum: 1, maximum: 10, default: 1.5 },
        resolution: { type: "string", enum: ["480P", "720P", "1080P"], default: "720P" },
        family: { type: "string", enum: ["auto", "seedance-2.6", "happywan", "pixverse-v7", "kling-4.5", "seedance-2.5"], default: "auto" },
        pack: { type: "string", enum: ["studio", "creator", "starter"], default: "studio" },
        prefer_flash: { type: "boolean", default: true },
        exclude_volatile: { type: "boolean", default: false },
        image_model: { type: "string", enum: ["yw-image-2.6-fast", "nano-banana-3", "none"], default: "yw-image-2.6-fast" },
        image_resolution: { type: "string", enum: ["1K", "2K", "4K"], default: "1K" },
        include_reference_video: { type: "boolean", default: false },
      },
    },
  },
  {
    name: "list_ywave_models",
    description:
      "Fetch YWave's live public catalog & 12-hour health metrics (https://studio.imzyw.com/api/public/models) with automatic offline fallback to the 2026-12-28 snapshot. Returns exact model IDs, health.successRate, health.avgDurationSec, statusNote (e.g. Fastest & Stable / Stable / Flash pool · May pause), and volatilePool flags without exposing signed URLs.",
    inputSchema: {
      type: "object",
      properties: {
        category: { type: "string", enum: ["ALL", "VIDEO", "IMAGE"], default: "ALL" },
        query: { type: "string", default: "" },
        active_only: { type: "boolean", default: true },
        exclude_volatile: { type: "boolean", default: false },
        min_success_rate: { type: "number", minimum: 0, maximum: 100, default: 0, description: "Filter out models whose live 12h health.successRate is below this threshold." },
        include_full_catalog: { type: "boolean", default: false },
        offline_only: { type: "boolean", default: false },
      },
    },
  },
  {
    name: "generate_api_snippet",
    description:
      "Generate runnable Python, Node.js, or cURL integration code for https://studio.imzyw.com/api/open/v1 with optional live 12h health auto-check (/api/public/models) and Idempotency-Key retry safety.",
    inputSchema: {
      type: "object",
      properties: {
        language: { type: "string", enum: ["python", "node", "curl"], default: "python" },
        protocol: { type: "string", enum: ["native", "new_api", "volcengine_ark"], default: "native", description: "native uses X-API-Key; others emit Authorization: Bearer against unified /api/open/v1." },
        model_id: { type: "string", default: "model-392400771926196214" },
        duration_seconds: { type: "integer", minimum: 1, maximum: 60, default: 15 },
        resolution: { type: "string", default: "720p" },
        aspect_ratio: { type: "string", default: "16:9" },
        include_health_check: { type: "boolean", default: true },
        prompt: { type: "string" },
      },
    },
  },
];

function sanitizeSnapshotModel(m) {
  return {
    model_id: m.id,
    name: m.name,
    category: m.category,
    status: m.status,
    volatile_pool: Boolean(m.volatile_pool),
    status_note: { en: m.status_note },
    health: null,
    supports_first_last_frame: m.supports_first_last_frame,
    supports_reference_images: m.supports_reference_images,
    max_reference_images: m.max_reference_images,
    supports_reference_videos: m.supports_reference_videos,
    max_reference_videos: m.max_reference_videos,
    supports_reference_audios: m.supports_reference_audios,
    max_reference_audios: m.max_reference_audios,
    variants: m.variants.map((v) => ({
      code: v.code,
      resolution: v.resolution,
      billing_unit: v.billing_unit,
      price_credits: microToNumber(v.price_micro),
      price_formatted:
        v.billing_unit === "SECOND"
          ? `${formatCredits(v.price_micro)}/s`
          : v.billing_unit === "IMAGE"
            ? `${formatCredits(v.price_micro)}/img`
            : `${formatCredits(v.price_micro)}/clip`,
      duration_range_seconds:
        v.min_duration_seconds != null && v.max_duration_seconds != null
          ? `${v.min_duration_seconds}-${v.max_duration_seconds}s`
          : null,
    })),
  };
}

function sanitizeLiveModel(m) {
  const cat = String(m.category || "").toUpperCase();
  const normalizedCategory = cat.startsWith("VIDEO") ? "VIDEO" : cat.startsWith("IMAGE") ? "IMAGE" : cat || "OTHER";
  const h = m.health
    ? {
        window_hours: m.health.windowHours ?? 12,
        success_rate: m.health.successRate ?? null,
        avg_duration_sec: m.health.avgDurationSec ?? null,
      }
    : null;
  const note = m.statusNote
    ? {
        code: m.statusNote.code ?? null,
        tier: m.statusNote.tier ?? null,
        en: m.statusNote.en ?? null,
        ru: m.statusNote.ru ?? null,
      }
    : null;
  return {
    model_id: m.code || (m.id ? `model-${m.id}` : ""),
    name: m.displayName || m.code || "",
    manufacturer: m.manufacturer || null,
    category: normalizedCategory,
    status: m.status || "UNKNOWN",
    volatile_pool: Boolean(m.volatilePool),
    status_note: note,
    health: h,
    supports_first_last_frame: Boolean(m.supportsFirstLastFrames || (m.supportsFirstFrame && m.supportsLastFrame)),
    supports_reference_images: Boolean(m.supportsReferenceImages),
    max_reference_images: Number(m.maxReferenceImages ?? 0),
    supports_reference_videos: Boolean(m.supportsReferenceVideos),
    max_reference_videos: Number(m.maxReferenceVideos ?? 0),
    supports_reference_audios: Boolean(m.supportsReferenceAudios),
    max_reference_audios: Number(m.maxReferenceAudios ?? 0),
    variants: Array.isArray(m.variants)
      ? m.variants.map((v) => ({
          code: v.code || "",
          display_name: v.displayName || v.code || "",
          billing_unit: v.billingUnit || "",
          price_credits: v.creditsPerUnit != null ? Number(v.creditsPerUnit) : null,
          reference_video_price_credits: v.referenceVideoUnitPrice != null ? Number(v.referenceVideoUnitPrice) : null,
          duration_range_seconds:
            v.minDurationSeconds != null && v.maxDurationSeconds != null
              ? `${v.minDurationSeconds}-${v.maxDurationSeconds}s`
              : null,
        }))
      : [],
  };
}

function filterModels(items, { category, query, activeOnly, excludeVolatile, minSuccessRate }) {
  const q = query.trim().toLowerCase();
  return items.filter((item) => {
    if (activeOnly && item.status !== "ACTIVE") return false;
    if (excludeVolatile && item.volatile_pool) return false;
    if (minSuccessRate > 0 && item.health && item.health.success_rate != null && item.health.success_rate < minSuccessRate) {
      return false;
    }
    if (category === "VIDEO" && item.category !== "VIDEO") return false;
    if (category === "IMAGE" && item.category !== "IMAGE") return false;
    if (q) {
      const hay = `${item.model_id} ${item.name} ${item.manufacturer || ""} ${item.status_note?.en || ""}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

async function listYwaveModels(params = {}) {
  const category = String(params.category ?? "ALL").trim().toUpperCase();
  const query = String(params.query ?? "");
  const activeOnly = params.active_only !== undefined ? Boolean(params.active_only) : true;
  const excludeVolatile = Boolean(params.exclude_volatile ?? false);
  const minSuccessRate = Number(params.min_success_rate ?? 0);
  const includeFullCatalog = Boolean(params.include_full_catalog ?? false);
  const offlineOnly = Boolean(params.offline_only ?? false);

  if (!["ALL", "VIDEO", "IMAGE"].includes(category)) {
    throw new Error(`Unsupported category "${category}". Use one of: ALL, VIDEO, IMAGE.`);
  }

  let source = "snapshot_fallback";
  let fallbackReason = offlineOnly ? "offline_only requested" : null;
  let totalCatalogCount = VERIFIED_MODELS.length;
  let liveActiveCount = VERIFIED_MODELS.filter((m) => m.status === "ACTIVE").length;
  let models = VERIFIED_MODELS.map(sanitizeSnapshotModel);

  if (!offlineOnly) {
    try {
      const res = await fetch(PLATFORM_INFO.live_catalog_endpoint, {
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(LIVE_CATALOG_TIMEOUT_MS),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const payload = await res.json();
      if (!payload || !Array.isArray(payload.data)) {
        throw new Error("Unexpected catalog JSON shape");
      }
      const sanitizedAll = payload.data.map(sanitizeLiveModel);
      totalCatalogCount = sanitizedAll.length;
      liveActiveCount = sanitizedAll.filter((m) => m.status === "ACTIVE").length;
      const curatedIds = new Set(VERIFIED_MODELS.map((m) => m.id));
      models = includeFullCatalog || query.trim()
        ? sanitizedAll
        : sanitizedAll.filter((m) => curatedIds.has(m.model_id));
      source = "live";
      fallbackReason = null;
    } catch (err) {
      fallbackReason = `Live fetch failed (${err?.message || "unknown error"}); served verified ${SNAPSHOT_DATE} snapshot.`;
    }
  }

  const filtered = filterModels(models, { category, query, activeOnly, excludeVolatile, minSuccessRate });

  return {
    source,
    snapshot_date: SNAPSHOT_DATE,
    fallback_reason: fallbackReason,
    catalog_summary: {
      total_models_in_source: totalCatalogCount,
      active_models_in_source: liveActiveCount,
      returned_count: filtered.length,
      scope: includeFullCatalog || query.trim() ? "full_matching" : "curated_14",
    },
    filters: { category, query, active_only: activeOnly, exclude_volatile: excludeVolatile, min_success_rate: minSuccessRate },
    terms: PLATFORM_INFO.terms,
    links: {
      global_studio: PLATFORM_INFO.global_studio_url,
      api_base: PLATFORM_INFO.api_base_url,
      live_health_api: PLATFORM_INFO.live_catalog_endpoint,
      telegram_bot: PLATFORM_INFO.telegram_bot_url,
      api_guide: PLATFORM_INFO.global_api_key_url,
      tutorials: PLATFORM_INFO.english_tutorials_url,
      z2u_escrow_store: PLATFORM_INFO.z2u_escrow_store_url,
    },
    models: filtered,
  };
}

async function handleToolCall(name, args = {}) {
  switch (name) {
    case "compare_ai_video_pricing":
      return compareAiVideoPricing(args);
    case "estimate_short_drama_budget":
      return estimateShortDramaBudget(args);
    case "list_ywave_models":
      return await listYwaveModels(args);
    case "generate_api_snippet":
      return generateApiSnippet(args);
    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

// --- Dual-mode JSON-RPC stdio transport (newline-delimited JSON & Content-Length) ---
let detectedFraming = "newline";
let inputBuffer = Buffer.alloc(0);

function writeMessage(obj) {
  const json = JSON.stringify(obj);
  if (detectedFraming === "content-length") {
    const body = Buffer.from(json, "utf8");
    const header = Buffer.from(`Content-Length: ${body.length}\r\n\r\n`, "utf8");
    process.stdout.write(Buffer.concat([header, body]));
  } else {
    process.stdout.write(`${json}\n`);
  }
}

function sendResult(id, result) {
  writeMessage({ jsonrpc: "2.0", id, result });
}

function sendError(id, code, message, data) {
  const err = { code, message };
  if (data !== undefined) err.data = data;
  writeMessage({ jsonrpc: "2.0", id: id ?? null, error: err });
}

async function dispatchMessage(rawText) {
  let msg;
  try {
    msg = JSON.parse(rawText);
  } catch {
    sendError(null, -32700, "Parse error");
    return;
  }

  if (!msg || typeof msg !== "object" || msg.jsonrpc !== "2.0" || typeof msg.method !== "string") {
    if (msg && Object.prototype.hasOwnProperty.call(msg, "id")) {
      sendError(msg.id, -32600, "Invalid Request");
    }
    return;
  }

  const hasId = Object.prototype.hasOwnProperty.call(msg, "id") && msg.id !== undefined;
  const { id, method, params } = msg;
  if (!hasId) return;

  try {
    switch (method) {
      case "initialize": {
        const clientVersion = params?.protocolVersion;
        const protocolVersion = SUPPORTED_PROTOCOL_VERSIONS.includes(clientVersion)
          ? clientVersion
          : DEFAULT_PROTOCOL_VERSION;
        sendResult(id, {
          protocolVersion,
          capabilities: { tools: {} },
          serverInfo: { name: SERVER_NAME, version: SERVER_VERSION },
          instructions:
            "Use YWave tools to compare live 2026-12-28 credit pricing (Seedance 2.6 Flash $0.037–$0.044/s saving 75%–80% vs Western APIs, HappyWan 2–45s, PixVerse V7 60s, Kling 4.5, YW Image 2.6 Fast, Nano Banana 3), inspect live 12h health metrics via https://studio.imzyw.com/api/public/models, estimate short-drama budgets, and generate runnable code snippets for https://studio.imzyw.com/api/open/v1.",
        });
        return;
      }
      case "ping": {
        sendResult(id, {});
        return;
      }
      case "tools/list": {
        sendResult(id, { tools: TOOLS });
        return;
      }
      case "tools/call": {
        const toolName = params?.name;
        const toolArgs = params?.arguments ?? {};
        if (typeof toolName !== "string" || !toolName) {
          sendError(id, -32602, "Missing required parameter: name");
          return;
        }
        try {
          const data = await handleToolCall(toolName, toolArgs);
          sendResult(id, {
            content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
            isError: false,
          });
        } catch (toolErr) {
          sendResult(id, {
            content: [{ type: "text", text: JSON.stringify({ error: toolErr?.message || String(toolErr) }, null, 2) }],
            isError: true,
          });
        }
        return;
      }
      default: {
        sendError(id, -32601, `Method not found: ${method}`);
        return;
      }
    }
  } catch (err) {
    sendError(id, -32603, "Internal error", err?.message || String(err));
  }
}

let processingChain = Promise.resolve();
function enqueueDispatch(rawText) {
  processingChain = processingChain.then(() => dispatchMessage(rawText));
}

function drainBuffer() {
  while (inputBuffer.length > 0) {
    while (inputBuffer.length > 0 && (inputBuffer[0] === 0x0d || inputBuffer[0] === 0x0a)) {
      inputBuffer = inputBuffer.subarray(1);
    }
    if (inputBuffer.length === 0) break;

    const preview = inputBuffer.subarray(0, Math.min(32, inputBuffer.length)).toString("ascii");
    if (/^Content-Length:/i.test(preview)) {
      const headerEndCRLF = inputBuffer.indexOf("\r\n\r\n");
      const headerEndLF = inputBuffer.indexOf("\n\n");
      let headerEnd = -1;
      let sepLen = 0;
      if (headerEndCRLF !== -1 && (headerEndLF === -1 || headerEndCRLF < headerEndLF)) {
        headerEnd = headerEndCRLF;
        sepLen = 4;
      } else if (headerEndLF !== -1) {
        headerEnd = headerEndLF;
        sepLen = 2;
      }
      if (headerEnd === -1) break;

      const headerStr = inputBuffer.subarray(0, headerEnd).toString("ascii");
      const match = /Content-Length:\s*(\d+)/i.exec(headerStr);
      if (!match) {
        sendError(null, -32700, "Invalid Content-Length header");
        inputBuffer = inputBuffer.subarray(headerEnd + sepLen);
        continue;
      }
      const length = Number(match[1]);
      const frameEnd = headerEnd + sepLen + length;
      if (inputBuffer.length < frameEnd) break;

      detectedFraming = "content-length";
      const bodyStr = inputBuffer.subarray(headerEnd + sepLen, frameEnd).toString("utf8");
      inputBuffer = inputBuffer.subarray(frameEnd);
      enqueueDispatch(bodyStr);
      continue;
    }

    const nl = inputBuffer.indexOf(0x0a);
    if (nl === -1) break;
    detectedFraming = "newline";
    const line = inputBuffer.subarray(0, nl).toString("utf8").trim();
    inputBuffer = inputBuffer.subarray(nl + 1);
    if (line) enqueueDispatch(line);
  }
}

process.stdin.on("data", (chunk) => {
  inputBuffer = Buffer.concat([inputBuffer, chunk]);
  drainBuffer();
});

process.stdin.on("end", () => {
  const trailing = inputBuffer.toString("utf8").trim();
  if (trailing && !/^Content-Length:/i.test(trailing)) {
    inputBuffer = Buffer.alloc(0);
    enqueueDispatch(trailing);
  }
});

process.stdout.on("error", (err) => {
  if (err && err.code === "EPIPE") process.exit(0);
});
