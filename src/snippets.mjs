/**
 * Runnable API snippet generator for YWave Unified Global REST Gateway:
 *   Base URL:    https://studio.imzyw.com/api/open/v1
 *   Health URL:  https://studio.imzyw.com/api/public/models
 */
import { PLATFORM_INFO, VERIFIED_MODELS } from "./pricing-data.mjs";

const ALLOWED_LANGUAGES = ["python", "node", "curl"];
const ALLOWED_PROTOCOLS = ["native", "new_api", "volcengine_ark"];

function isImageModel(modelId) {
  const known = VERIFIED_MODELS.find((m) => m.id === modelId);
  return known?.category === "IMAGE";
}

function escapeSingleQuotedBash(str) {
  return String(str).replace(/'/g, `'\\''`);
}

function buildPythonSnippet({ baseUrl, healthUrl, modelId, durationSeconds, resolution, aspectRatio, prompt, isImage, useBearer, includeHealthCheck }) {
  const authKey = useBearer ? "Authorization" : "X-API-Key";
  const authVal = useBearer ? 'f"Bearer {API_KEY}"' : "API_KEY";
  const healthBlock = includeHealthCheck
    ? `\n# Optional: check live 12h health before submitting batch runs (public, no key required)\nhealth = requests.get("${healthUrl}", headers={"Accept": "application/json", "User-Agent": "ywave-client/1.0"}, timeout=15).json()\ntarget = next((m for m in health.get("data", []) if m.get("code") == "${modelId}"), None)\nif target and target.get("status") != "ACTIVE":\n    raise RuntimeError(f"Model ${modelId} is {target.get('status')}: {target.get('statusNote')}")\n`
    : "";

  if (isImage) {
    const upper = resolution.toUpperCase();
    const imageVariant = upper === "4K" ? "IMAGE_4K" : upper === "2K" ? "IMAGE_2K" : "DEFAULT";
    const imageRes = upper === "4K" ? "IMAGE_4K" : upper === "2K" ? "IMAGE_2K" : "IMAGE_1K";
    return `import os
import time
import uuid
import requests

BASE_URL = "${baseUrl}"
API_KEY = os.environ["YWAVE_API_KEY"]
${healthBlock}
headers = {
    "${authKey}": ${authVal},
    "Idempotency-Key": f"img-{uuid.uuid4()}",
    "Content-Type": "application/json",
}

payload = {
    "model": "${modelId}",
    "variant": "${imageVariant}",
    "resolution": "${imageRes}",
    "prompt": ${JSON.stringify(prompt)},
    "aspect_ratio": "${aspectRatio}",
    "media": [],
}

resp = requests.post(f"{BASE_URL}/images/generations", headers=headers, json=payload, timeout=30)
resp.raise_for_status()
data = resp.json()
print("Queued:", data)

run_id = (data.get("data") or {}).get("id")
if run_id:
    while True:
        poll = requests.get(f"{BASE_URL}/runs/{run_id}", headers={"${authKey}": ${authVal}}, timeout=15)
        poll.raise_for_status()
        status_data = poll.json().get("data", {})
        if status_data.get("status") in ("SUCCESS", "FAILED", "CANCELLED"):
            print("Final:", status_data)
            break
        time.sleep(4)
`;
  }

  return `import os
import time
import uuid
import requests

BASE_URL = "${baseUrl}"
API_KEY = os.environ["YWAVE_API_KEY"]
${healthBlock}
headers = {
    "${authKey}": ${authVal},
    "Idempotency-Key": f"vid-{uuid.uuid4()}",
    "Content-Type": "application/json",
}

payload = {
    "model": "${modelId}",
    "prompt": ${JSON.stringify(prompt)},
    "duration": ${durationSeconds},
    "resolution": "${resolution.toLowerCase()}",
    "aspect_ratio": "${aspectRatio}",
    "media": [],
}

resp = requests.post(f"{BASE_URL}/videos/generations", headers=headers, json=payload, timeout=30)
resp.raise_for_status()
created = resp.json()
print("Queued:", created)

# Persist finished video to your own S3/R2/OSS within 24 hours.
run_id = (created.get("data") or {}).get("id") or created.get("id")
if run_id:
    while True:
        poll = requests.get(f"{BASE_URL}/runs/{run_id}", headers={"${authKey}": ${authVal}}, timeout=15)
        poll.raise_for_status()
        status_data = poll.json().get("data", poll.json())
        state = str(status_data.get("status", "")).upper()
        if state in ("SUCCESS", "SUCCEEDED", "FAILED", "CANCELLED"):
            print("Final:", status_data)
            break
        time.sleep(5)
`;
}

function buildNodeSnippet({ baseUrl, healthUrl, modelId, durationSeconds, resolution, aspectRatio, prompt, isImage, useBearer, includeHealthCheck }) {
  const authLine = useBearer
    ? `Authorization: \`Bearer \${process.env.YWAVE_API_KEY}\`,`
    : `"X-API-Key": process.env.YWAVE_API_KEY,`;
  const healthBlock = includeHealthCheck
    ? `\n// Check live 12h health before submitting batch runs (public, no key needed)\nconst healthRes = await fetch("${healthUrl}");\nconst healthData = await healthRes.json();\nconst target = (healthData.data || []).find((m) => m.code === "${modelId}");\nif (target && target.status !== "ACTIVE") {\n  throw new Error(\`Model ${modelId} is \${target.status}: \${target.statusNote?.en ?? ""}\`);\n}\n`
    : "";

  if (isImage) {
    const upper = resolution.toUpperCase();
    const imageVariant = upper === "4K" ? "IMAGE_4K" : upper === "2K" ? "IMAGE_2K" : "DEFAULT";
    const imageRes = upper === "4K" ? "IMAGE_4K" : upper === "2K" ? "IMAGE_2K" : "IMAGE_1K";
    return `import crypto from "node:crypto";

const BASE_URL = "${baseUrl}";
if (!process.env.YWAVE_API_KEY) throw new Error("Set YWAVE_API_KEY first");
${healthBlock}
const res = await fetch(\`\${BASE_URL}/images/generations\`, {
  method: "POST",
  headers: {
    ${authLine}
    "Idempotency-Key": \`img-\${crypto.randomUUID()}\`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    model: "${modelId}",
    variant: "${imageVariant}",
    resolution: "${imageRes}",
    prompt: ${JSON.stringify(prompt)},
    aspect_ratio: "${aspectRatio}",
    media: [],
  }),
  signal: AbortSignal.timeout(30_000),
});

if (!res.ok) throw new Error(\`HTTP \${res.status}: \${await res.text()}\`);
console.log("Queued:", await res.json());
`;
  }

  return `import crypto from "node:crypto";

const BASE_URL = "${baseUrl}";
if (!process.env.YWAVE_API_KEY) throw new Error("Set YWAVE_API_KEY first");
${healthBlock}
const res = await fetch(\`\${BASE_URL}/videos/generations\`, {
  method: "POST",
  headers: {
    ${authLine}
    "Idempotency-Key": \`vid-\${crypto.randomUUID()}\`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    model: "${modelId}",
    prompt: ${JSON.stringify(prompt)},
    duration: ${durationSeconds},
    resolution: "${resolution.toLowerCase()}",
    aspect_ratio: "${aspectRatio}",
    media: [],
  }),
  signal: AbortSignal.timeout(30_000),
});

if (!res.ok) throw new Error(\`HTTP \${res.status}: \${await res.text()}\`);
const created = await res.json();
const runId = created?.data?.id ?? created?.id;
console.log("Queued:", runId, created);

if (runId) {
  while (true) {
    await new Promise((r) => setTimeout(r, 5000));
    const poll = await fetch(\`\${BASE_URL}/runs/\${runId}\`, {
      headers: { ${authLine} },
      signal: AbortSignal.timeout(15_000),
    });
    const statusJson = await poll.json();
    const state = String(statusJson?.data?.status ?? statusJson?.status ?? "").toUpperCase();
    if (["SUCCESS", "SUCCEEDED", "FAILED", "CANCELLED"].includes(state)) {
      console.log("Final:", statusJson);
      break;
    }
  }
}
`;
}

function buildCurlSnippet({ baseUrl, healthUrl, modelId, durationSeconds, resolution, aspectRatio, prompt, isImage, useBearer, includeHealthCheck }) {
  const authHeader = useBearer ? `Authorization: Bearer $YWAVE_API_KEY` : `X-API-Key: $YWAVE_API_KEY`;
  const healthPrefix = includeHealthCheck
    ? `# 1. Optional live 12h health check (public, no key needed)\ncurl -sS "${healthUrl}"\n\n# 2. Submit job\n`
    : "";

  if (isImage) {
    const upper = resolution.toUpperCase();
    const imageVariant = upper === "4K" ? "IMAGE_4K" : upper === "2K" ? "IMAGE_2K" : "DEFAULT";
    const imageRes = upper === "4K" ? "IMAGE_4K" : upper === "2K" ? "IMAGE_2K" : "IMAGE_1K";
    const body = JSON.stringify({ model: modelId, variant: imageVariant, resolution: imageRes, prompt, aspect_ratio: aspectRatio, media: [] }, null, 2);
    return `${healthPrefix}curl -sS -X POST "${baseUrl}/images/generations" \\
  -H "${authHeader}" \\
  -H "Idempotency-Key: img-$(uuidgen)" \\
  -H "Content-Type: application/json" \\
  -d '${escapeSingleQuotedBash(body)}'`;
  }

  const body = JSON.stringify({ model: modelId, prompt, duration: durationSeconds, resolution: resolution.toLowerCase(), aspect_ratio: aspectRatio, media: [] }, null, 2);
  return `${healthPrefix}curl -sS -X POST "${baseUrl}/videos/generations" \\
  -H "${authHeader}" \\
  -H "Idempotency-Key: vid-$(uuidgen)" \\
  -H "Content-Type: application/json" \\
  -d '${escapeSingleQuotedBash(body)}'`;
}

export function generateApiSnippet(params = {}) {
  const language = String(params.language ?? "python").trim().toLowerCase();
  const protocol = String(params.protocol ?? "native").trim().toLowerCase();
  const modelId = String(params.model_id ?? "model-392400771926196214").trim();
  const durationSeconds = Number(params.duration_seconds ?? 15);
  const resolution = String(params.resolution ?? "720p").trim();
  const aspectRatio = String(params.aspect_ratio ?? "16:9").trim();
  const includeHealthCheck = params.include_health_check !== undefined ? Boolean(params.include_health_check) : true;
  const prompt = String(
    params.prompt ?? "A sweeping golden-hour aerial shot over misty bamboo mountains, cinematic lighting, smooth camera push-in"
  ).trim();

  if (!ALLOWED_LANGUAGES.includes(language)) {
    throw new Error(`Unsupported language "${language}". Use one of: ${ALLOWED_LANGUAGES.join(", ")}.`);
  }
  if (!ALLOWED_PROTOCOLS.includes(protocol)) {
    throw new Error(`Unsupported protocol "${protocol}". Use one of: ${ALLOWED_PROTOCOLS.join(", ")}.`);
  }
  if (!/^model-\d+$/.test(modelId)) {
    throw new Error(`Invalid model_id "${modelId}". Expected format "model-<digits>".`);
  }
  if (!Number.isInteger(durationSeconds) || durationSeconds < 1 || durationSeconds > 60) {
    throw new Error("duration_seconds must be an integer between 1 and 60.");
  }

  const baseUrl = PLATFORM_INFO.api_base_url;
  const healthUrl = PLATFORM_INFO.live_catalog_endpoint;
  const useBearer = protocol !== "native";
  const isImage = isImageModel(modelId);
  const args = { baseUrl, healthUrl, modelId, durationSeconds, resolution, aspectRatio, prompt, isImage, useBearer, includeHealthCheck };

  let code = "";
  if (language === "python") code = buildPythonSnippet(args);
  if (language === "node") code = buildNodeSnippet(args);
  if (language === "curl") code = buildCurlSnippet(args);

  return {
    language,
    protocol: "native",
    auth_header: useBearer ? "Authorization: Bearer $YWAVE_API_KEY" : "X-API-Key: $YWAVE_API_KEY",
    base_url: baseUrl,
    live_health_url: healthUrl,
    env_var: "YWAVE_API_KEY",
    model_id: modelId,
    media_type: isImage ? "IMAGE" : "VIDEO",
    idempotency_tip: "Always pass a deterministic Idempotency-Key per shot so network retries never double-charge.",
    persistence_tip: "Download and persist finished media within 24 hours of task SUCCESS.",
    global_studio_url: PLATFORM_INFO.global_studio_url,
    telegram_bot_url: PLATFORM_INFO.telegram_bot_url,
    api_guide_url: PLATFORM_INFO.global_api_key_url,
    tutorials_url: PLATFORM_INFO.english_tutorials_url,
    code,
  };
}
