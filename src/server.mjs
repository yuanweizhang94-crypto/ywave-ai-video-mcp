#!/usr/bin/env node
/**
 * YWave AI Video MCP Server (Zero-dependency Node.js ESM, MCP stdio JSON-RPC 2.0)
 *
 * Supports both:
 *  - Newline-delimited JSON framing (MCP stdio 2024-11-05 / 2025-03-26+)
 *  - Content-Length header framing (LSP / legacy MCP stdio clients)
 *
 * Automatically mirrors the framing mode used by the connected client.
 */
import {
  PLATFORM_INFO,
  SNAPSHOT_DATE,
  VERIFIED_MODELS,
  compareAiVideoPricing,
  estimateShortDramaBudget,
  formatCny,
  microToCnyNumber,
} from "./pricing-data.mjs";
import { generateApiSnippet } from "./snippets.mjs";

const SERVER_NAME = "ywave-ai-video-mcp";
const SERVER_VERSION = "1.2.0";
const SUPPORTED_PROTOCOL_VERSIONS = ["2025-06-18", "2025-03-26", "2024-11-05"];
const DEFAULT_PROTOCOL_VERSION = "2024-11-05";
const LIVE_CATALOG_TIMEOUT_MS = 6000;

const TOOLS = [
  {
    name: "compare_ai_video_pricing",
    description:
      "Compare verified YWave public retail pricing (per-second vs per-run routes) across Seedance 2.6 ($0.02/s, save 85%+ vs fal.ai & BytePlus), Meta Muse Video 2 (30s Native Synced Audio ~$0.37 / ¥1.90 flat), HappyWan (45s), PixVerse V7 (60s), Kling 4.5, and Seedance 2.5 against official cloud rates.",
    inputSchema: {
      type: "object",
      properties: {
        duration_seconds: {
          type: "integer",
          minimum: 1,
          maximum: 180,
          default: 15,
          description: "Target clip duration in seconds.",
        },
        resolution: {
          type: "string",
          enum: ["480P", "720P", "1080P"],
          default: "720P",
          description: "Target video resolution tier.",
        },
        family: {
          type: "string",
          enum: ["all", "seedance-2.6", "muse-video-2", "happywan", "pixverse-v7", "kling-4.5", "seedance-2.5"],
          default: "all",
          description: "Optional model family filter.",
        },
        include_reference_video: {
          type: "boolean",
          default: false,
          description: "When true, only include models that accept reference video input.",
        },
        include_maintenance: {
          type: "boolean",
          default: false,
          description: "When true, include models marked MAINTENANCE in the 2026-12-26 snapshot.",
        },
      },
    },
  },
  {
    name: "estimate_short_drama_budget",
    description:
      "Estimate total production budget (CNY & approx USD) for an AI short drama, ad batch, or multi-episode series using optimal YWave video routes (splitting long shots if needed) plus optional LJ image2.6 / Banana 3 / Magic MJ keyframes and retake multiplier.",
    inputSchema: {
      type: "object",
      properties: {
        episode_count: {
          type: "integer",
          minimum: 1,
          maximum: 1000,
          default: 10,
          description: "Number of episodes or video deliverables.",
        },
        episode_duration_seconds: {
          type: "integer",
          minimum: 4,
          maximum: 3600,
          default: 60,
          description: "Target runtime per episode in seconds.",
        },
        shots_per_episode: {
          type: "integer",
          minimum: 1,
          maximum: 200,
          default: 4,
          description: "Number of generated shots per episode.",
        },
        keyframes_per_shot: {
          type: "integer",
          minimum: 0,
          maximum: 20,
          default: 1,
          description: "Number of storyboard/keyframe images generated per shot.",
        },
        retake_factor: {
          type: "number",
          minimum: 1,
          maximum: 10,
          default: 1.5,
          description: "Generation retry/selection multiplier (e.g. 1.5 means 50% extra takes).",
        },
        resolution: {
          type: "string",
          enum: ["480P", "720P", "1080P"],
          default: "720P",
          description: "Target video resolution.",
        },
        family: {
          type: "string",
          enum: ["auto", "seedance-2.6", "muse-video-2", "happywan", "pixverse-v7", "kling-4.5", "seedance-2.5"],
          default: "auto",
          description: "Model family preference (auto selects lowest-cost active route).",
        },
        prefer_flash: {
          type: "boolean",
          default: true,
          description: "Allow Flash-tier routes (set false to restrict to Flagship/Standard).",
        },
        image_model: {
          type: "string",
          enum: ["lj-image-2.6", "banana-3", "magic-mj", "none"],
          default: "lj-image-2.6",
          description: "Image model used for keyframes.",
        },
        image_resolution: {
          type: "string",
          enum: ["1K", "2K", "4K"],
          default: "1K",
          description: "Keyframe image resolution.",
        },
        include_reference_video: {
          type: "boolean",
          default: false,
          description: "Require video model to support reference video input.",
        },
      },
    },
  },
  {
    name: "list_ywave_models",
    description:
      "Fetch YWave's live public model catalog (https://yw.ljvideo.cn/api/model-catalog) with automatic offline fallback to the verified 2026-12-26 snapshot. Returns exact model IDs, live ACTIVE/MAINTENANCE status, capabilities, and variant pricing without exposing signed URLs.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          enum: ["ALL", "VIDEO", "IMAGE"],
          default: "ALL",
          description: "Filter models by media category.",
        },
        query: {
          type: "string",
          default: "",
          description: "Optional case-insensitive substring match against model ID or name.",
        },
        active_only: {
          type: "boolean",
          default: true,
          description: "When true, return only ACTIVE models.",
        },
        include_full_catalog: {
          type: "boolean",
          default: false,
          description: "When true (and live fetch succeeds), return all matching live models instead of prioritizing the 15 curated models.",
        },
        offline_only: {
          type: "boolean",
          default: false,
          description: "Skip live network fetch and return the verified 2026-12-26 snapshot directly.",
        },
      },
    },
  },
  {
    name: "generate_api_snippet",
    description:
      "Generate runnable Python, Node.js, or cURL integration code for YWave Global White-Label Gateway (https://studio.imzyw.com/api/open/v1) or China Direct protocols (/api/open/v1, /api/compat/v1, /api/compat/v3 on yw.ljvideo.cn) with Idempotency-Key retry safety.",
    inputSchema: {
      type: "object",
      properties: {
        language: {
          type: "string",
          enum: ["python", "node", "curl"],
          default: "python",
          description: "Output programming language.",
        },
        protocol: {
          type: "string",
          enum: ["native", "new_api", "volcengine_ark"],
          default: "native",
          description: "Target YWave protocol (global gateway uses unified native /api/open/v1).",
        },
        region: {
          type: "string",
          enum: ["china", "global"],
          default: "global",
          description: "Global English white-label gateway (https://studio.imzyw.com/api/open/v1) or China direct (https://yw.ljvideo.cn).",
        },
        model_id: {
          type: "string",
          default: "model-392400771926196214",
          description: "Exact YWave model code (model-<digits>).",
        },
        duration_seconds: {
          type: "integer",
          minimum: 1,
          maximum: 60,
          default: 15,
          description: "Video clip duration in seconds (ignored for image models).",
        },
        resolution: {
          type: "string",
          default: "720p",
          description: "Resolution tier (e.g. 480p, 720p, 1080p, or 1K/2K/4K for images).",
        },
        aspect_ratio: {
          type: "string",
          default: "16:9",
          description: "Output aspect ratio (e.g. 16:9, 9:16, 1:1).",
        },
        prompt: {
          type: "string",
          description: "Prompt text embedded in the snippet.",
        },
      },
    },
  },
];

function sanitizeSnapshotModel(m) {
  return {
    model_id: m.id,
    name: m.name,
    display_name: m.display_name_zh,
    category: m.category,
    status: m.status,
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
      price_cny: microToCnyNumber(v.price_micro_yuan),
      price_formatted:
        v.billing_unit === "SECOND"
          ? `${formatCny(v.price_micro_yuan)}/s`
          : v.billing_unit === "IMAGE"
            ? `${formatCny(v.price_micro_yuan)}/image`
            : `${formatCny(v.price_micro_yuan)}/run`,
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
  return {
    model_id: m.code || (m.id ? `model-${m.id}` : ""),
    name: m.displayName || m.code || "",
    display_name: m.displayName || "",
    manufacturer: m.manufacturer || null,
    category: normalizedCategory,
    raw_category: m.category || null,
    status: m.status || "UNKNOWN",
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
          price_cny: v.creditsPerUnit != null ? Number(v.creditsPerUnit) : null,
          reference_video_price_cny:
            v.referenceVideoUnitPrice != null ? Number(v.referenceVideoUnitPrice) : null,
          duration_range_seconds:
            v.minDurationSeconds != null && v.maxDurationSeconds != null
              ? `${v.minDurationSeconds}-${v.maxDurationSeconds}s`
              : null,
        }))
      : [],
  };
}

function filterModels(items, { category, query, activeOnly }) {
  const q = query.trim().toLowerCase();
  return items.filter((item) => {
    if (activeOnly && item.status !== "ACTIVE") return false;
    if (category === "VIDEO" && item.category !== "VIDEO") return false;
    if (category === "IMAGE" && item.category !== "IMAGE") return false;
    if (q) {
      const hay = `${item.model_id} ${item.name} ${item.display_name || ""} ${item.manufacturer || ""}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

async function listYwaveModels(params = {}) {
  const category = String(params.category ?? "ALL").trim().toUpperCase();
  const query = String(params.query ?? "");
  const activeOnly = params.active_only !== undefined ? Boolean(params.active_only) : true;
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
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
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

  const filtered = filterModels(models, { category, query, activeOnly });

  return {
    source,
    snapshot_date: SNAPSHOT_DATE,
    fallback_reason: fallbackReason,
    catalog_summary: {
      total_models_in_source: totalCatalogCount,
      active_models_in_source: liveActiveCount,
      returned_count: filtered.length,
      scope: includeFullCatalog || query.trim() ? "full_matching" : "curated_15",
    },
    filters: { category, query, active_only: activeOnly },
    terms: PLATFORM_INFO.terms,
    links: {
      models: PLATFORM_INFO.models_url,
      api_docs: PLATFORM_INFO.api_docs_url,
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
let detectedFraming = "newline"; // updated dynamically when first request arrives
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

  // Notifications have no id and receive no response
  if (!hasId) {
    return;
  }

  try {
    switch (method) {
      case "initialize": {
        const clientVersion = params?.protocolVersion;
        const protocolVersion = SUPPORTED_PROTOCOL_VERSIONS.includes(clientVersion)
          ? clientVersion
          : DEFAULT_PROTOCOL_VERSION;
        sendResult(id, {
          protocolVersion,
          capabilities: {
            tools: {},
          },
          serverInfo: {
            name: SERVER_NAME,
            version: SERVER_VERSION,
          },
          instructions:
            "Use YWave tools to compare verified AI video API pricing (Seedance 2.6 from $0.02/s, Meta Muse Video 2 30s Native Audio ~$0.37 / ¥1.90, PixVerse V7 60s, HappyWan 45s, Kling 4.5), estimate short-drama budgets, fetch live model status, and generate runnable code snippets for https://studio.imzyw.com/api/open/v1 (Global) and https://yw.ljvideo.cn (China).",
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
    // Trim leading CRLF/LF between frames
    while (
      inputBuffer.length > 0 &&
      (inputBuffer[0] === 0x0d || inputBuffer[0] === 0x0a)
    ) {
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
      if (headerEnd === -1) break; // wait for complete headers

      const headerStr = inputBuffer.subarray(0, headerEnd).toString("ascii");
      const match = /Content-Length:\s*(\d+)/i.exec(headerStr);
      if (!match) {
        sendError(null, -32700, "Invalid Content-Length header");
        inputBuffer = inputBuffer.subarray(headerEnd + sepLen);
        continue;
      }
      const length = Number(match[1]);
      const frameEnd = headerEnd + sepLen + length;
      if (inputBuffer.length < frameEnd) break; // wait for complete body

      detectedFraming = "content-length";
      const bodyStr = inputBuffer.subarray(headerEnd + sepLen, frameEnd).toString("utf8");
      inputBuffer = inputBuffer.subarray(frameEnd);
      enqueueDispatch(bodyStr);
      continue;
    }

    // Newline-delimited JSON
    const nl = inputBuffer.indexOf(0x0a);
    if (nl === -1) break; // wait for newline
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
  // Handle final unterminated newline-delimited frame if present
  const trailing = inputBuffer.toString("utf8").trim();
  if (trailing && !/^Content-Length:/i.test(trailing)) {
    inputBuffer = Buffer.alloc(0);
    enqueueDispatch(trailing);
  }
});

// Guard stdout pipe closure when client exits cleanly
process.stdout.on("error", (err) => {
  if (err && err.code === "EPIPE") {
    process.exit(0);
  }
});
