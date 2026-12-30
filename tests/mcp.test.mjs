import { describe, it } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SERVER_PATH = path.resolve(__dirname, "../src/server.mjs");

class McpClient {
  constructor(mode = "newline", env = {}) {
    this.mode = mode;
    this.child = spawn(process.execPath, [SERVER_PATH], {
      stdio: ["pipe", "pipe", "pipe"],
      env: { ...process.env, ...env },
    });
    this.stderr = "";
    this.buffer = Buffer.alloc(0);
    this.pending = new Map();
    this.unexpected = [];
    this.nextId = 1;

    this.child.stderr.on("data", (chunk) => { this.stderr += chunk.toString("utf8"); });
    this.child.stdout.on("data", (chunk) => {
      this.buffer = Buffer.concat([this.buffer, chunk]);
      this.#drain();
    });
  }

  #drain() {
    while (this.buffer.length > 0) {
      if (this.mode === "content-length") {
        while (this.buffer.length > 0 && (this.buffer[0] === 0x0d || this.buffer[0] === 0x0a)) {
          this.buffer = this.buffer.subarray(1);
        }
        if (this.buffer.length === 0) break;
        const headerEnd = this.buffer.indexOf("\r\n\r\n");
        if (headerEnd === -1) break;
        const headerStr = this.buffer.subarray(0, headerEnd).toString("ascii");
        const m = /Content-Length:\s*(\d+)/i.exec(headerStr);
        assert.ok(m, `Expected Content-Length header, got: ${headerStr}`);
        const len = Number(m[1]);
        const end = headerEnd + 4 + len;
        if (this.buffer.length < end) break;
        const body = this.buffer.subarray(headerEnd + 4, end).toString("utf8");
        this.buffer = this.buffer.subarray(end);
        this.#onMessage(JSON.parse(body));
      } else {
        const nl = this.buffer.indexOf(0x0a);
        if (nl === -1) break;
        const line = this.buffer.subarray(0, nl).toString("utf8").trim();
        this.buffer = this.buffer.subarray(nl + 1);
        if (line) this.#onMessage(JSON.parse(line));
      }
    }
  }

  #onMessage(msg) {
    if (msg.id !== undefined && this.pending.has(msg.id)) {
      const { resolve, timer } = this.pending.get(msg.id);
      clearTimeout(timer);
      this.pending.delete(msg.id);
      resolve(msg);
    } else {
      this.unexpected.push(msg);
    }
  }

  #write(obj) {
    const json = JSON.stringify(obj);
    if (this.mode === "content-length") {
      const body = Buffer.from(json, "utf8");
      const header = Buffer.from(`Content-Length: ${body.length}\r\n\r\n`, "utf8");
      this.child.stdin.write(Buffer.concat([header, body]));
    } else {
      this.child.stdin.write(`${json}\n`);
    }
  }

  notify(method, params = {}) {
    this.#write({ jsonrpc: "2.0", method, params });
  }

  request(method, params = {}, timeoutMs = 15_000) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`Timeout waiting for ${method} (id=${id}). stderr=${this.stderr}`));
      }, timeoutMs);
      this.pending.set(id, { resolve, timer });
      this.#write({ jsonrpc: "2.0", id, method, params });
    });
  }

  async close() {
    this.child.stdin.end();
    await new Promise((resolve) => {
      this.child.once("exit", resolve);
      setTimeout(() => { this.child.kill("SIGTERM"); resolve(); }, 2000).unref();
    });
    assert.equal(this.stderr, "", `Unexpected stderr output: ${this.stderr}`);
  }
}

function parseToolJson(response) {
  assert.ok(response.result, `Expected result, got: ${JSON.stringify(response)}`);
  assert.equal(response.result.isError, false, `Tool returned error: ${JSON.stringify(response.result)}`);
  assert.equal(response.result.content[0].type, "text");
  return JSON.parse(response.result.content[0].text);
}

describe("ywave-ai-video-mcp (newline-delimited stdio)", () => {
  it("completes handshake, lists 4 tools, and executes 2026-12-28 pricing/health/snippets accurately", async () => {
    const client = new McpClient("newline");
    try {
      const init = await client.request("initialize", {
        protocolVersion: "2025-03-26",
        capabilities: {},
        clientInfo: { name: "node-test-client", version: "1.0.0" },
      });
      assert.equal(init.result.protocolVersion, "2025-03-26");
      assert.equal(init.result.serverInfo.name, "ywave-ai-video-mcp");
      assert.equal(init.result.serverInfo.version, "2.0.1");

      client.notify("notifications/initialized");
      const ping = await client.request("ping");
      assert.deepEqual(ping.result, {});
      assert.equal(client.unexpected.length, 0);

      const toolsResp = await client.request("tools/list");
      assert.deepEqual(toolsResp.result.tools.map((t) => t.name), [
        "compare_ai_video_pricing",
        "estimate_short_drama_budget",
        "list_ywave_models",
        "generate_api_snippet",
        "ywave_check_balance",
        "ywave_upload_media",
        "ywave_generate_image",
        "ywave_generate_video",
        "ywave_generate_audio",
        "ywave_enhance_video",
        "ywave_get_run",
      ]);

      // 1. Seedance 2.6 Flash 30s 720P -> Flat Rate (6.00 cr) beats Per-Sec (7.20 cr)
      const cmpFlash30 = parseToolJson(
        await client.request("tools/call", {
          name: "compare_ai_video_pricing",
          arguments: { duration_seconds: 30, resolution: "720P", family: "seedance-2.6" },
        })
      );
      assert.equal(cmpFlash30.cheapest_option.model_id, "model-392334768842175204");
      assert.equal(cmpFlash30.cheapest_option.clip_cost_credits, 6);
      assert.equal(cmpFlash30.options.find((o) => o.model_id === "model-392400771926196214").clip_cost_credits, 7.2);
      assert.equal(cmpFlash30.options.find((o) => o.model_id === "model-1797839494588339").clip_cost_credits, 10);
      assert.equal(cmpFlash30.options.find((o) => o.model_id === "model-392314331259042377").clip_cost_credits, 19.8);

      // 2. With ref video, Flat Rate must be excluded -> Flash Per-Sec wins (20 * 0.24 = 4.80 cr)
      const cmpRef20 = parseToolJson(
        await client.request("tools/call", {
          name: "compare_ai_video_pricing",
          arguments: { duration_seconds: 20, resolution: "720P", family: "seedance-2.6", include_reference_video: true },
        })
      );
      assert.equal(cmpRef20.cheapest_option.model_id, "model-392400771926196214");
      assert.equal(cmpRef20.cheapest_option.clip_cost_credits, 4.8);
      assert.ok(!cmpRef20.options.some((o) => o.model_id === "model-392334768842175204"));

      // 3. HappyWan 45s 720P -> Promo Flat (4.60 cr, volatile) vs exclude_volatile -> Per-Sec (14.58 cr)
      const cmpHwPromo = parseToolJson(
        await client.request("tools/call", {
          name: "compare_ai_video_pricing",
          arguments: { duration_seconds: 45, resolution: "720P", family: "happywan" },
        })
      );
      assert.equal(cmpHwPromo.cheapest_option.model_id, "model-395663641099104262");
      assert.equal(cmpHwPromo.cheapest_option.clip_cost_credits, 4.6);
      assert.equal(cmpHwPromo.cheapest_option.volatile_pool, true);

      const cmpHwStable = parseToolJson(
        await client.request("tools/call", {
          name: "compare_ai_video_pricing",
          arguments: { duration_seconds: 45, resolution: "720P", family: "happywan", exclude_volatile: true },
        })
      );
      assert.equal(cmpHwStable.cheapest_option.model_id, "model-388373234946412546");
      assert.equal(cmpHwStable.cheapest_option.clip_cost_credits, 14.58);

      // 4. PixVerse V7 60s 1080P = 27.948 cr
      const cmpPv7 = parseToolJson(
        await client.request("tools/call", {
          name: "compare_ai_video_pricing",
          arguments: { duration_seconds: 60, resolution: "1080P", family: "pixverse-v7" },
        })
      );
      assert.equal(cmpPv7.cheapest_option.model_id, "model-1797423901545409");
      assert.equal(cmpPv7.cheapest_option.clip_cost_credits, 27.948);

      // 5. Kling 4.5 1080P routing tip references 480P draft workflow
      const cmpKling = parseToolJson(
        await client.request("tools/call", {
          name: "compare_ai_video_pricing",
          arguments: { duration_seconds: 30, resolution: "1080P", family: "kling-4.5" },
        })
      );
      assert.equal(cmpKling.cheapest_option.model_id, "model-390902319505469232");
      assert.ok(cmpKling.routing_tips.some((t) => t.includes("480P draft mode")));

      // 6. estimate_short_drama_budget: 10 eps * 60s / 4 shots = 15s/shot, 40 shots
      // Flash Per-Sec: 15 * 0.24 = 3.60 cr * 40 = 144.00 cr
      // YW Image 2.6 Fast 1K: 40 * 0.04 = 1.60 cr
      // Subtotal = 145.60 * 1.5 retake = 218.40 cr
      const budget = parseToolJson(
        await client.request("tools/call", {
          name: "estimate_short_drama_budget",
          arguments: {
            episode_count: 10,
            episode_duration_seconds: 60,
            shots_per_episode: 4,
            keyframes_per_shot: 1,
            retake_factor: 1.5,
            resolution: "720P",
            family: "seedance-2.6",
            prefer_flash: true,
            image_model: "yw-image-2.6-fast",
            image_resolution: "1K",
          },
        })
      );
      assert.equal(budget.selected_video_model.model_id, "model-392400771926196214");
      assert.equal(budget.selected_video_model.cost_per_shot_credits, 3.6);
      assert.equal(budget.selected_video_model.base_cost_credits, 144);
      assert.equal(budget.image_keyframes.base_cost_credits, 1.6);
      assert.equal(budget.totals.base_subtotal_credits, 145.6);
      assert.equal(budget.totals.total_with_retakes_credits, 218.4);

      // 7. Nano Banana 3 keyframe budget
      const budgetBanana = parseToolJson(
        await client.request("tools/call", {
          name: "estimate_short_drama_budget",
          arguments: {
            episode_count: 1,
            episode_duration_seconds: 15,
            shots_per_episode: 1,
            keyframes_per_shot: 2,
            retake_factor: 1.0,
            resolution: "720P",
            family: "seedance-2.6",
            image_model: "nano-banana-3",
            image_resolution: "2K",
          },
        })
      );
      assert.equal(budgetBanana.image_keyframes.model_id, "model-1796815661017002");
      assert.equal(budgetBanana.image_keyframes.base_cost_credits, 0.92);

      // 8. list_ywave_models offline fallback + live health check
      const listOffline = parseToolJson(
        await client.request("tools/call", {
          name: "list_ywave_models",
          arguments: { offline_only: true, active_only: false },
        })
      );
      assert.equal(listOffline.source, "snapshot_fallback");
      assert.equal(listOffline.models.length, 15);
      assert.ok(listOffline.models.some((m) => m.model_id === "model-396607063372597160" && m.volatile_pool === true));
      assert.ok(listOffline.models.some((m) => m.model_id === "model-395663641099104262" && m.volatile_pool === true));

      const listLive = parseToolJson(
        await client.request("tools/call", {
          name: "list_ywave_models",
          arguments: { active_only: true, category: "ALL", min_success_rate: 90 },
        })
      );
      assert.ok(["live", "snapshot_fallback"].includes(listLive.source));
      assert.ok(listLive.models.length >= 10);
      assert.ok(!JSON.stringify(listLive).includes("X-Amz-Signature"));
      if (listLive.source === "live") {
        const flashLive = listLive.models.find((m) => m.model_id === "model-392400771926196214");
        assert.ok(flashLive?.health && typeof flashLive.health.success_rate === "number");
        assert.ok(flashLive?.status_note?.en);
      }

      // 9. generate_api_snippet (always unified https://studio.imzyw.com/api/open/v1 + /api/public/models)
      const pyNative = parseToolJson(
        await client.request("tools/call", {
          name: "generate_api_snippet",
          arguments: { language: "python", protocol: "native", model_id: "model-392400771926196214", duration_seconds: 15, resolution: "720p" },
        })
      );
      assert.equal(pyNative.base_url, "https://studio.imzyw.com/api/open/v1");
      assert.ok(pyNative.code.includes("https://studio.imzyw.com/api/public/models"));
      assert.ok(pyNative.code.includes("X-API-Key"));
      assert.ok(pyNative.code.includes("Idempotency-Key"));

      const nodeBearer = parseToolJson(
        await client.request("tools/call", {
          name: "generate_api_snippet",
          arguments: { language: "node", protocol: "new_api", model_id: "model-395663641099104262", duration_seconds: 30, resolution: "720p" },
        })
      );
      assert.equal(nodeBearer.base_url, "https://studio.imzyw.com/api/open/v1");
      assert.ok(nodeBearer.code.includes("Authorization: `Bearer"));

      const curlImg = parseToolJson(
        await client.request("tools/call", {
          name: "generate_api_snippet",
          arguments: { language: "curl", protocol: "native", model_id: "model-102055135080873991", resolution: "2K" },
        })
      );
      assert.equal(curlImg.media_type, "IMAGE");
      assert.ok(curlImg.code.includes("/images/generations"));
      assert.ok(curlImg.code.includes("IMAGE_2K"));

      // 10. Error handling
      assert.equal((await client.request("tools/call", { name: "compare_ai_video_pricing", arguments: { duration_seconds: 999 } })).result.isError, true);
      assert.equal((await client.request("tools/call", { name: "does_not_exist", arguments: {} })).result.isError, true);
      assert.equal((await client.request("nonexistent/method")).error.code, -32601);
    } finally {
      await client.close();
    }
  });
});

describe("ywave-ai-video-mcp (Content-Length stdio with UTF-8)", () => {
  it("handles Content-Length framing accurately with multi-byte prompts", async () => {
    const client = new McpClient("content-length");
    try {
      const init = await client.request("initialize", {
        protocolVersion: "2024-11-05",
        capabilities: {},
        clientInfo: { name: "lsp-frame-client", version: "1.0.0" },
      });
      assert.equal(init.result.protocolVersion, "2024-11-05");

      const snip = parseToolJson(
        await client.request("tools/call", {
          name: "generate_api_snippet",
          arguments: {
            language: "curl",
            protocol: "volcengine_ark",
            model_id: "model-392334768842175204",
            prompt: "Неоновый Токио под дождем, кинематографичный пролет камеры",
          },
        })
      );
      assert.equal(snip.base_url, "https://studio.imzyw.com/api/open/v1");
      assert.ok(snip.code.includes("Неоновый Токио"));
      assert.ok(snip.code.includes("Authorization: Bearer $YWAVE_API_KEY"));
    } finally {
      await client.close();
    }
  });
});

describe("ywave-ai-video-mcp v2.0.0 executable tools", () => {
  it("returns friendly key setup guidance when YWAVE_API_KEY is missing", async () => {
    const client = new McpClient("newline", { YWAVE_API_KEY: "", YWAVE_REGION: "global" });
    try {
      await client.request("initialize", { protocolVersion: "2025-03-26", capabilities: {} });
      const bal = parseToolJson(await client.request("tools/call", { name: "ywave_check_balance", arguments: {} }));
      assert.equal(bal.ok, false);
      assert.equal(bal.error, "MISSING_API_KEY");
      assert.ok(bal.get_key_url.includes("studio.imzyw.com"));

      const balCn = parseToolJson(await client.request("tools/call", { name: "ywave_check_balance", arguments: { region: "cn" } }));
      assert.equal(balCn.ok, false);
      assert.ok(balCn.get_key_url.includes("yw.ljvideo.cn/developer"));
    } finally {
      await client.close();
    }
  });

  it("executes all 7 new tools against a mock Open v1 server", async () => {
    const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "ywmcp-v2-"));
    const refImg = path.join(tmpDir, "ref.png");
    const srcVid = path.join(tmpDir, "src.mp4");
    await fs.writeFile(refImg, Buffer.from("89504e470d0a1a0a", "hex"));
    await fs.writeFile(srcVid, Buffer.from("mock-mp4"));

    const polls = new Map();
    const server = http.createServer(async (req, res) => {
      const u = new URL(req.url, "http://127.0.0.1");
      const chunks = [];
      for await (const c of req) chunks.push(c);
      const raw = Buffer.concat(chunks).toString("utf8");

      const send = (status, body) => {
        res.writeHead(status, { "Content-Type": "application/json" });
        res.end(JSON.stringify(body));
      };

      if (u.pathname.startsWith("/files/")) {
        res.writeHead(200, { "Content-Type": u.pathname.endsWith(".mp4") ? "video/mp4" : "image/png" });
        res.end(Buffer.from(`dl:${u.pathname}`));
        return;
      }

      if (req.headers["x-api-key"] !== "mock-v2-key") {
        send(401, { message: "bad key" });
        return;
      }

      if (u.pathname === "/api/open/v1/balance") {
        send(200, { data: { credits: 42.5 } });
      } else if (u.pathname === "/api/open/v1/media/upload") {
        assert.ok((req.headers["content-type"] || "").includes("multipart/form-data"));
        const id = raw.includes("src.mp4") ? "vid_1" : "img_1";
        send(200, { data: { storageKey: `k/${id}`, url: `http://127.0.0.1:${server.address().port}/files/${id}.png` } });
      } else if (u.pathname === "/api/open/v1/images/generations") {
        polls.set("run_img", 0);
        send(200, { data: { id: "run_img", status: "QUEUED" } });
      } else if (u.pathname === "/api/open/v1/videos/generations") {
        polls.set("run_vid", 0);
        send(200, { data: { id: "run_vid", status: "QUEUED" } });
      } else if (u.pathname === "/api/open/v1/audios/generations") {
        send(200, { data: { id: "run_aud", status: "QUEUED" } });
      } else if (u.pathname === "/api/open/v1/videos/enhancements/generations") {
        send(200, { data: { id: "run_enh", status: "QUEUED" } });
      } else if (u.pathname.startsWith("/api/open/v1/runs/")) {
        const id = u.pathname.split("/").pop();
        const c = (polls.get(id) ?? 0) + 1;
        polls.set(id, c);
        if (c < 2 && id === "run_vid") {
          send(200, { data: { id, status: "RUNNING" } });
        } else {
          send(200, {
            data: {
              id,
              status: "SUCCESS",
              outputs: {
                asset: {
                  url: `http://127.0.0.1:${server.address().port}/files/${id}.mp4`,
                  storageKey: `out/${id}`,
                },
              },
            },
          });
        }
      } else {
        send(404, { message: `unexpected path ${u.pathname}` });
      }
    });

    await new Promise((r) => server.listen(0, "127.0.0.1", r));
    const apiBase = `http://127.0.0.1:${server.address().port}/api/open/v1`;
    const client = new McpClient("newline", { YWAVE_API_KEY: "mock-v2-key", YWAVE_API_BASE: apiBase });

    try {
      await client.request("initialize", { protocolVersion: "2025-03-26", capabilities: {} });

      const bal = parseToolJson(await client.request("tools/call", { name: "ywave_check_balance", arguments: {} }));
      assert.equal(bal.ok, true);
      assert.equal(bal.balance.credits, 42.5);

      const up = parseToolJson(await client.request("tools/call", { name: "ywave_upload_media", arguments: { file_path: refImg } }));
      assert.equal(up.ok, true);
      assert.equal(up.storage_key, "k/img_1");

      const img = parseToolJson(await client.request("tools/call", {
        name: "ywave_generate_image",
        arguments: { prompt: "rainy neon street", ref_image_paths: [refImg], wait: true, poll_interval_ms: 50, output_dir: path.join(tmpDir, "img_out") },
      }));
      assert.equal(img.ok, true);
      assert.equal(img.uploaded_media.length, 1);

      const vid = parseToolJson(await client.request("tools/call", {
        name: "ywave_generate_video",
        arguments: { prompt: "slow dolly in", first_frame_path: refImg, duration: 5, wait: false },
      }));
      assert.equal(vid.ok, true);
      assert.equal(vid.run_id, "run_vid");

      const run = parseToolJson(await client.request("tools/call", {
        name: "ywave_get_run",
        arguments: { run_id: "run_vid", wait: true, poll_interval_ms: 50, output_path: path.join(tmpDir, "vid_out.mp4") },
      }));
      assert.equal(run.ok, true);
      assert.equal(run.status, "SUCCESS");
      assert.equal((await fs.readFile(run.local_path, "utf8")).startsWith("dl:"), true);

      const aud = parseToolJson(await client.request("tools/call", {
        name: "ywave_generate_audio",
        arguments: { text: "Midnight call." },
      }));
      assert.equal(aud.ok, true);
      assert.equal(aud.run_id, "run_aud");

      const enh = parseToolJson(await client.request("tools/call", {
        name: "ywave_enhance_video",
        arguments: { video_path: srcVid, resolution: "1080P" },
      }));
      assert.equal(enh.ok, true);
      assert.equal(enh.run_id, "run_enh");
    } finally {
      await client.close();
      await new Promise((r) => server.close(r));
      await fs.rm(tmpDir, { recursive: true, force: true });
    }
  });
});
