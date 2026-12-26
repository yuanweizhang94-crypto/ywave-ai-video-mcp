/**
 * Runnable API snippet generator for YWave's 3 compatible protocols:
 * - Native Open API (/api/open/v1) with X-API-Key
 * - New API / One-API (/api/compat/v1) with Authorization: Bearer
 * - Volcengine Ark (/api/compat/v3) with Authorization: Bearer
 */
import { PLATFORM_INFO, VERIFIED_MODELS } from "./pricing-data.mjs";

const ALLOWED_LANGUAGES = ["python", "node", "curl"];
const ALLOWED_PROTOCOLS = ["native", "new_api", "volcengine_ark"];
const ALLOWED_REGIONS = ["china", "global"];

function isImageModel(modelId) {
  const known = VERIFIED_MODELS.find((m) => m.id === modelId);
  return known?.category === "IMAGE";
}

function escapeSingleQuotedBash(str) {
  return String(str).replace(/'/g, `'\\''`);
}

function buildPythonSnippet({ baseUrl, protocol, modelId, durationSeconds, resolution, aspectRatio, prompt, isImage }) {
  const authHeaderKey = protocol === "native" ? "X-API-Key" : "Authorization";
  const authHeaderVal = protocol === "native" ? 'API_KEY' : 'f"Bearer {API_KEY}"';

  if (isImage) {
    const endpointPath = protocol === "native" ? "/images/generations" : "/images/generations";
    const imageVariant = resolution.toUpperCase() === "4K" ? "IMAGE_4K" : resolution.toUpperCase() === "2K" ? "IMAGE_2K" : "DEFAULT";
    const imageRes = resolution.toUpperCase() === "4K" ? "IMAGE_4K" : resolution.toUpperCase() === "2K" ? "IMAGE_2K" : "IMAGE_1K";
    return `import os
import time
import uuid
import requests

BASE_URL = "${baseUrl}"
API_KEY = os.environ["YWAVE_API_KEY"]

headers = {
    "${authHeaderKey}": ${authHeaderVal},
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

resp = requests.post(f"{BASE_URL}${endpointPath}", headers=headers, json=payload, timeout=30)
resp.raise_for_status()
data = resp.json()
print("Queued:", data)

# For async jobs returning data.id, poll GET /runs/{id} and download outputs within 24h.
run_id = (data.get("data") or {}).get("id")
if run_id and "${protocol}" == "native":
    while True:
        poll = requests.get(f"{BASE_URL}/runs/{run_id}", headers={"X-API-Key": API_KEY}, timeout=15)
        poll.raise_for_status()
        status_data = poll.json().get("data", {})
        if status_data.get("status") in ("SUCCESS", "FAILED", "CANCELLED"):
            print("Final:", status_data)
            break
        time.sleep(4)
`;
  }

  if (protocol === "volcengine_ark") {
    return `import os
import time
import uuid
import requests

BASE_URL = "${baseUrl}"
API_KEY = os.environ["YWAVE_API_KEY"]

headers = {
    "Authorization": f"Bearer {API_KEY}",
    "Idempotency-Key": f"ark-{uuid.uuid4()}",
    "Content-Type": "application/json",
}

payload = {
    "model": "${modelId}",
    "content": [
        {"type": "text", "text": ${JSON.stringify(prompt)}}
    ],
    "duration": ${durationSeconds},
    "resolution": "${resolution.toLowerCase()}",
    "ratio": "${aspectRatio}",
}

resp = requests.post(f"{BASE_URL}/contents/generations/tasks", headers=headers, json=payload, timeout=30)
resp.raise_for_status()
task = resp.json()
print("Task created:", task)

# Poll task status (confirm exact field names in https://yw.ljvideo.cn/api-docs)
task_id = task.get("id") or (task.get("data") or {}).get("id")
if task_id:
    while True:
        poll = requests.get(
            f"{BASE_URL}/contents/generations/tasks/{task_id}",
            headers={"Authorization": f"Bearer {API_KEY}"},
            timeout=15,
        )
        poll.raise_for_status()
        result = poll.json()
        state = result.get("status") or (result.get("data") or {}).get("status")
        if str(state).upper() in ("SUCCEEDED", "SUCCESS", "FAILED", "CANCELLED"):
            print("Final:", result)
            break
        time.sleep(5)
`;
  }

  const endpointPath = "/videos/generations";
  return `import os
import time
import uuid
import requests

BASE_URL = "${baseUrl}"
API_KEY = os.environ["YWAVE_API_KEY"]

headers = {
    "${authHeaderKey}": ${authHeaderVal},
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

resp = requests.post(f"{BASE_URL}${endpointPath}", headers=headers, json=payload, timeout=30)
resp.raise_for_status()
created = resp.json()
print("Queued:", created)

# Persist finished video to your own OSS/R2/S3 within 24 hours.
run_id = (created.get("data") or {}).get("id") or created.get("id")
if run_id:
    poll_path = f"/runs/{run_id}" if "${protocol}" == "native" else f"/videos/generations/{run_id}"
    while True:
        poll = requests.get(f"{BASE_URL}{poll_path}", headers={"${authHeaderKey}": ${authHeaderVal}}, timeout=15)
        poll.raise_for_status()
        status_data = poll.json().get("data", poll.json())
        state = str(status_data.get("status", "")).upper()
        if state in ("SUCCESS", "SUCCEEDED", "FAILED", "CANCELLED"):
            print("Final:", status_data)
            break
        time.sleep(5)
`;
}

function buildNodeSnippet({ baseUrl, protocol, modelId, durationSeconds, resolution, aspectRatio, prompt, isImage }) {
  const authLine =
    protocol === "native"
      ? `"X-API-Key": process.env.YWAVE_API_KEY,`
      : `Authorization: \`Bearer \${process.env.YWAVE_API_KEY}\`,`;

  if (isImage) {
    const imageVariant = resolution.toUpperCase() === "4K" ? "IMAGE_4K" : resolution.toUpperCase() === "2K" ? "IMAGE_2K" : "DEFAULT";
    const imageRes = resolution.toUpperCase() === "4K" ? "IMAGE_4K" : resolution.toUpperCase() === "2K" ? "IMAGE_2K" : "IMAGE_1K";
    return `import crypto from "node:crypto";

const BASE_URL = "${baseUrl}";
if (!process.env.YWAVE_API_KEY) throw new Error("Set YWAVE_API_KEY first");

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
const data = await res.json();
console.log("Queued:", data);
`;
  }

  if (protocol === "volcengine_ark") {
    return `import crypto from "node:crypto";

const BASE_URL = "${baseUrl}";
if (!process.env.YWAVE_API_KEY) throw new Error("Set YWAVE_API_KEY first");

const res = await fetch(\`\${BASE_URL}/contents/generations/tasks\`, {
  method: "POST",
  headers: {
    Authorization: \`Bearer \${process.env.YWAVE_API_KEY}\`,
    "Idempotency-Key": \`ark-\${crypto.randomUUID()}\`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    model: "${modelId}",
    content: [{ type: "text", text: ${JSON.stringify(prompt)} }],
    duration: ${durationSeconds},
    resolution: "${resolution.toLowerCase()}",
    ratio: "${aspectRatio}",
  }),
  signal: AbortSignal.timeout(30_000),
});

if (!res.ok) throw new Error(\`HTTP \${res.status}: \${await res.text()}\`);
const task = await res.json();
console.log("Task created:", task);
`;
  }

  const pollPathExpr = protocol === "native" ? "`${BASE_URL}/runs/${runId}`" : "`${BASE_URL}/videos/generations/${runId}`";
  return `import crypto from "node:crypto";

const BASE_URL = "${baseUrl}";
if (!process.env.YWAVE_API_KEY) throw new Error("Set YWAVE_API_KEY first");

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
  // Poll until SUCCESS / FAILED and persist outputs within 24 hours.
  while (true) {
    await new Promise((r) => setTimeout(r, 5000));
    const poll = await fetch(${pollPathExpr}, {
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

function buildCurlSnippet({ baseUrl, protocol, modelId, durationSeconds, resolution, aspectRatio, prompt, isImage }) {
  const authHeader =
    protocol === "native" ? `X-API-Key: $YWAVE_API_KEY` : `Authorization: Bearer $YWAVE_API_KEY`;

  if (isImage) {
    const imageVariant = resolution.toUpperCase() === "4K" ? "IMAGE_4K" : resolution.toUpperCase() === "2K" ? "IMAGE_2K" : "DEFAULT";
    const imageRes = resolution.toUpperCase() === "4K" ? "IMAGE_4K" : resolution.toUpperCase() === "2K" ? "IMAGE_2K" : "IMAGE_1K";
    const body = JSON.stringify(
      {
        model: modelId,
        variant: imageVariant,
        resolution: imageRes,
        prompt,
        aspect_ratio: aspectRatio,
        media: [],
      },
      null,
      2
    );
    return `curl -sS -X POST "${baseUrl}/images/generations" \\
  -H "${authHeader}" \\
  -H "Idempotency-Key: img-$(uuidgen)" \\
  -H "Content-Type: application/json" \\
  -d '${escapeSingleQuotedBash(body)}'`;
  }

  if (protocol === "volcengine_ark") {
    const body = JSON.stringify(
      {
        model: modelId,
        content: [{ type: "text", text: prompt }],
        duration: durationSeconds,
        resolution: resolution.toLowerCase(),
        ratio: aspectRatio,
      },
      null,
      2
    );
    return `curl -sS -X POST "${baseUrl}/contents/generations/tasks" \\
  -H "Authorization: Bearer $YWAVE_API_KEY" \\
  -H "Idempotency-Key: ark-$(uuidgen)" \\
  -H "Content-Type: application/json" \\
  -d '${escapeSingleQuotedBash(body)}'`;
  }

  const body = JSON.stringify(
    {
      model: modelId,
      prompt,
      duration: durationSeconds,
      resolution: resolution.toLowerCase(),
      aspect_ratio: aspectRatio,
      media: [],
    },
    null,
    2
  );
  return `curl -sS -X POST "${baseUrl}/videos/generations" \\
  -H "${authHeader}" \\
  -H "Idempotency-Key: vid-$(uuidgen)" \\
  -H "Content-Type: application/json" \\
  -d '${escapeSingleQuotedBash(body)}'`;
}

export function generateApiSnippet(params = {}) {
  const language = String(params.language ?? "python").trim().toLowerCase();
  const protocol = String(params.protocol ?? "native").trim().toLowerCase();
  const region = String(params.region ?? "china").trim().toLowerCase();
  const modelId = String(params.model_id ?? "model-392400771926196214").trim();
  const durationSeconds = Number(params.duration_seconds ?? 15);
  const resolution = String(params.resolution ?? "720p").trim();
  const aspectRatio = String(params.aspect_ratio ?? "16:9").trim();
  const prompt = String(
    params.prompt ??
      "A sweeping golden-hour aerial shot over misty bamboo mountains, cinematic lighting, smooth camera push-in"
  ).trim();

  if (!ALLOWED_LANGUAGES.includes(language)) {
    throw new Error(`Unsupported language "${language}". Use one of: ${ALLOWED_LANGUAGES.join(", ")}.`);
  }
  if (!ALLOWED_PROTOCOLS.includes(protocol)) {
    throw new Error(`Unsupported protocol "${protocol}". Use one of: ${ALLOWED_PROTOCOLS.join(", ")}.`);
  }
  if (!ALLOWED_REGIONS.includes(region)) {
    throw new Error(`Unsupported region "${region}". Use one of: ${ALLOWED_REGIONS.join(", ")}.`);
  }
  if (!/^model-\d+$/.test(modelId)) {
    throw new Error(`Invalid model_id "${modelId}". Expected format "model-<digits>".`);
  }
  if (!Number.isInteger(durationSeconds) || durationSeconds < 1 || durationSeconds > 60) {
    throw new Error("duration_seconds must be an integer between 1 and 60.");
  }

  const isGlobal = region === "global";
  const effectiveProtocol = isGlobal ? "native" : protocol;
  const baseUrl = isGlobal
    ? PLATFORM_INFO.endpoints.global.native
    : PLATFORM_INFO.endpoints.china[protocol];
  const isImage = isImageModel(modelId);
  const args = { baseUrl, protocol: effectiveProtocol, modelId, durationSeconds, resolution, aspectRatio, prompt, isImage };

  let code = "";
  if (language === "python") code = buildPythonSnippet(args);
  if (language === "node") code = buildNodeSnippet(args);
  if (language === "curl") code = buildCurlSnippet(args);

  return {
    language,
    protocol: effectiveProtocol,
    requested_protocol: protocol,
    region,
    base_url: baseUrl,
    auth_header: effectiveProtocol === "native" ? "X-API-Key: $YWAVE_API_KEY" : "Authorization: Bearer $YWAVE_API_KEY",
    env_var: "YWAVE_API_KEY",
    model_id: modelId,
    media_type: isImage ? "IMAGE" : "VIDEO",
    ...(isGlobal && protocol !== "native"
      ? {
          protocol_note:
            "Global white-label gateway (https://studio.imzyw.com/api/open/v1) exposes the unified /api/open/v1 REST endpoint (accepts X-API-Key or Authorization: Bearer); /api/compat/v1 and /api/compat/v3 are domestic compatibility routes on https://yw.ljvideo.cn.",
        }
      : {}),
    idempotency_tip: "Always pass a deterministic Idempotency-Key per shot so network retries never double-charge.",
    persistence_tip: "Download and persist finished media within 24 hours of task SUCCESS.",
    global_studio_url: PLATFORM_INFO.global_studio_url,
    global_api_key_url: PLATFORM_INFO.global_api_key_url,
    docs_url: PLATFORM_INFO.api_docs_url,
    models_url: PLATFORM_INFO.models_url,
    code,
  };
}
