import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SERVER_PATH = path.resolve(__dirname, "../src/server.mjs");

class McpClient {
  constructor(mode = "newline") {
    this.mode = mode;
    this.child = spawn(process.execPath, [SERVER_PATH], {
      stdio: ["pipe", "pipe", "pipe"],
    });
    this.stderr = "";
    this.buffer = Buffer.alloc(0);
    this.pending = new Map();
    this.unexpected = [];
    this.nextId = 1;

    this.child.stderr.on("data", (chunk) => {
      this.stderr += chunk.toString("utf8");
    });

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
      setTimeout(() => {
        this.child.kill("SIGTERM");
        resolve();
      }, 2000).unref();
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
  it("completes MCP handshake, lists 4 tools, and executes all 4 tools accurately", async () => {
    const client = new McpClient("newline");
    try {
      // 1. initialize
      const init = await client.request("initialize", {
        protocolVersion: "2025-03-26",
        capabilities: {},
        clientInfo: { name: "node-test-client", version: "1.0.0" },
      });
      assert.equal(init.result.protocolVersion, "2025-03-26");
      assert.equal(init.result.serverInfo.name, "ywave-ai-video-mcp");
      assert.ok(init.result.capabilities.tools);

      // 2. notifications/initialized (must produce NO reply)
      client.notify("notifications/initialized");

      // 3. ping
      const ping = await client.request("ping");
      assert.deepEqual(ping.result, {});
      assert.equal(client.unexpected.length, 0);

      // 4. tools/list
      const toolsResp = await client.request("tools/list");
      const toolNames = toolsResp.result.tools.map((t) => t.name);
      assert.deepEqual(toolNames, [
        "compare_ai_video_pricing",
        "estimate_short_drama_budget",
        "list_ywave_models",
        "generate_api_snippet",
      ]);

      // 5. compare_ai_video_pricing — Seedance 2.6 Flash 30s (Per-Run ¥3.00 beats Per-Sec ¥3.60)
      const cmpFlash30 = parseToolJson(
        await client.request("tools/call", {
          name: "compare_ai_video_pricing",
          arguments: { duration_seconds: 30, resolution: "720P", family: "seedance-2.6" },
        })
      );
      assert.equal(cmpFlash30.cheapest_option.model_id, "model-392334768842175204");
      assert.equal(cmpFlash30.cheapest_option.clip_cost_cny, 3);
      assert.equal(cmpFlash30.cheapest_option.official_benchmark.official_clip_cost_cny, 45.3);
      const flashPerSecOpt = cmpFlash30.options.find((o) => o.model_id === "model-392400771926196214");
      assert.equal(flashPerSecOpt.clip_cost_cny, 3.6);
      const superDealOpt = cmpFlash30.options.find((o) => o.model_id === "model-1797839494588339");
      assert.equal(superDealOpt.clip_cost_cny, 5);

      // Flagship/Ref 20s: Flash Per-Sec with ref video = 20 * 0.12 = ¥2.40; Full Saver = ¥5.00
      const cmp20 = parseToolJson(
        await client.request("tools/call", {
          name: "compare_ai_video_pricing",
          arguments: { duration_seconds: 20, resolution: "720P", family: "seedance-2.6", include_reference_video: true },
        })
      );
      assert.equal(cmp20.cheapest_option.model_id, "model-392400771926196214");
      assert.equal(cmp20.cheapest_option.clip_cost_cny, 2.4);
      assert.ok(!cmp20.options.some((o) => o.model_id === "model-392334768842175204"), "No-ref model must be excluded");

      // HappyWan 45s 720P no ref video -> Per-Run ¥7.475 vs Bailian ¥27.00
      const cmpHw45 = parseToolJson(
        await client.request("tools/call", {
          name: "compare_ai_video_pricing",
          arguments: { duration_seconds: 45, resolution: "720P", family: "happywan" },
        })
      );
      assert.equal(cmpHw45.cheapest_option.model_id, "model-391156574416556714");
      assert.equal(cmpHw45.cheapest_option.clip_cost_cny, 7.475);
      assert.equal(cmpHw45.cheapest_option.official_benchmark.official_clip_cost_cny, 27);

      // HappyWan 45s 720P WITH ref video -> Special Per-Sec 45 * 0.18 = ¥8.10
      const cmpHw45Ref = parseToolJson(
        await client.request("tools/call", {
          name: "compare_ai_video_pricing",
          arguments: { duration_seconds: 45, resolution: "720P", family: "happywan", include_reference_video: true },
        })
      );
      assert.equal(cmpHw45Ref.cheapest_option.model_id, "model-388373234946412546");
      assert.equal(cmpHw45Ref.cheapest_option.clip_cost_cny, 8.1);

      // Meta Muse Video 2 30s 720P Native Synced Audio -> ¥1.90 flat (~$0.37 vs ¥17.28 / $2.40 official, 89.0% off)
      const cmpMuse = parseToolJson(
        await client.request("tools/call", {
          name: "compare_ai_video_pricing",
          arguments: { duration_seconds: 30, resolution: "720P", family: "muse-video-2" },
        })
      );
      assert.equal(cmpMuse.cheapest_option.model_id, "model-394873088030400010");
      assert.equal(cmpMuse.cheapest_option.clip_cost_cny, 1.9);
      assert.equal(cmpMuse.cheapest_option.official_benchmark.official_clip_cost_cny, 17.28);

      // 6. estimate_short_drama_budget — exact integer micro-yuan math
      // 10 eps * 60s / 4 shots = 15s per shot, 40 total shots
      // Flash Per-Sec 15 * 0.12 = ¥1.80 * 40 = ¥72.00
      // LJ image2.6 1K: 40 * 0.04 = ¥1.60
      // Subtotal = ¥73.60 * 1.5 retake = ¥110.40, suggested top-up = ¥120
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
            image_model: "lj-image-2.6",
            image_resolution: "1K",
          },
        })
      );
      assert.equal(budget.selected_video_model.model_id, "model-392400771926196214");
      assert.equal(budget.selected_video_model.cost_per_shot_cny, 1.8);
      assert.equal(budget.selected_video_model.base_cost_cny, 72);
      assert.equal(budget.image_keyframes.base_cost_cny, 1.6);
      assert.equal(budget.totals.base_subtotal_cny, 73.6);
      assert.equal(budget.totals.total_with_retakes_cny, 110.4);
      assert.equal(budget.totals.cost_per_episode_cny, 11.04);
      assert.equal(budget.totals.suggested_topup_cny, 120);

      // 7. list_ywave_models (offline deterministic fallback check + live catalog check)
      const listOfflineAll = parseToolJson(
        await client.request("tools/call", {
          name: "list_ywave_models",
          arguments: { offline_only: true, active_only: false },
        })
      );
      assert.equal(listOfflineAll.source, "snapshot_fallback");
      assert.equal(listOfflineAll.models.length, 15);
      const sd25Offline = listOfflineAll.models.find((m) => m.model_id === "model-380066518676792496");
      assert.equal(sd25Offline.status, "MAINTENANCE");
      const superDealOffline = listOfflineAll.models.find((m) => m.model_id === "model-1797839494588339");
      assert.equal(superDealOffline.max_reference_images, 30);
      assert.equal(superDealOffline.max_reference_videos, 10);
      assert.equal(superDealOffline.max_reference_audios, 10);
      const banana3Offline = listOfflineAll.models.find((m) => m.model_id === "model-1796815661017002");
      assert.equal(banana3Offline.status, "ACTIVE");
      assert.equal(banana3Offline.variants[0].price_cny, 0.345);
      assert.equal(banana3Offline.variants[1].price_cny, 0.46);
      assert.equal(banana3Offline.variants[2].price_cny, 0.69);

      // PixVerse V7 60s 1080P (~62% below ~¥0.90/s official 1080P)
      const cmpPv7 = parseToolJson(
        await client.request("tools/call", {
          name: "compare_ai_video_pricing",
          arguments: { duration_seconds: 60, resolution: "1080P", family: "pixverse-v7" },
        })
      );
      assert.equal(cmpPv7.cheapest_option.model_id, "model-1797423901545409");
      assert.equal(cmpPv7.cheapest_option.clip_cost_cny, 20.7);
      assert.equal(cmpPv7.cheapest_option.official_benchmark.official_clip_cost_cny, 54);

      // Kling 4.5 1080P routing tip mentions 480P draft workflow
      const cmpKling = parseToolJson(
        await client.request("tools/call", {
          name: "compare_ai_video_pricing",
          arguments: { duration_seconds: 30, resolution: "1080P", family: "kling-4.5" },
        })
      );
      assert.equal(cmpKling.cheapest_option.model_id, "model-390902319505469232");
      assert.ok(cmpKling.routing_tips.some((t) => t.includes("480P draft mode")));

      // Banana 3 keyframe budget estimate check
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
            prefer_flash: true,
            image_model: "banana-3",
            image_resolution: "2K",
          },
        })
      );
      assert.equal(budgetBanana.image_keyframes.model_id, "model-1796815661017002");
      assert.equal(budgetBanana.image_keyframes.base_cost_cny, 0.92);

      const listLive = parseToolJson(
        await client.request("tools/call", {
          name: "list_ywave_models",
          arguments: { active_only: true, category: "ALL" },
        })
      );
      assert.ok(["live", "snapshot_fallback"].includes(listLive.source));
      assert.ok(listLive.models.length >= 10);
      assert.ok(listLive.models.some((m) => m.model_id === "model-392400771926196214"));
      // Ensure zero signed cover URLs leak
      assert.ok(!JSON.stringify(listLive).includes("X-Amz-Signature"));

      // 8. generate_api_snippet (python/native, node/ark/global, curl/new_api/global, image model)
      const pyNative = parseToolJson(
        await client.request("tools/call", {
          name: "generate_api_snippet",
          arguments: {
            language: "python",
            protocol: "native",
            region: "china",
            model_id: "model-392400771926196214",
            duration_seconds: 15,
            resolution: "720p",
          },
        })
      );
      assert.equal(pyNative.base_url, "https://yw.ljvideo.cn/api/open/v1");
      assert.ok(pyNative.code.includes("X-API-Key"));
      assert.ok(pyNative.code.includes("Idempotency-Key"));
      assert.ok(pyNative.code.includes("model-392400771926196214"));
      assert.ok(pyNative.code.includes("YWAVE_API_KEY"));

      const nodeGlobal = parseToolJson(
        await client.request("tools/call", {
          name: "generate_api_snippet",
          arguments: {
            language: "node",
            protocol: "volcengine_ark",
            region: "global",
            model_id: "model-394873088030400010",
            duration_seconds: 30,
            resolution: "720p",
          },
        })
      );
      assert.equal(nodeGlobal.base_url, "https://studio.imzyw.com/api/open/v1");
      assert.equal(nodeGlobal.protocol, "native");
      assert.ok(nodeGlobal.code.includes("/videos/generations"));
      assert.ok(nodeGlobal.code.includes("X-API-Key"));

      const curlImg = parseToolJson(
        await client.request("tools/call", {
          name: "generate_api_snippet",
          arguments: {
            language: "curl",
            protocol: "native",
            region: "global",
            model_id: "model-1793885493943591",
            resolution: "2K",
          },
        })
      );
      assert.equal(curlImg.media_type, "IMAGE");
      assert.ok(curlImg.code.includes("/images/generations"));
      assert.ok(curlImg.code.includes("IMAGE_2K"));

      // 9. Error handling
      const badDuration = await client.request("tools/call", {
        name: "compare_ai_video_pricing",
        arguments: { duration_seconds: 999 },
      });
      assert.equal(badDuration.result.isError, true);

      const unknownTool = await client.request("tools/call", {
        name: "does_not_exist",
        arguments: {},
      });
      assert.equal(unknownTool.result.isError, true);

      const unknownMethod = await client.request("nonexistent/method");
      assert.equal(unknownMethod.error.code, -32601);
    } finally {
      await client.close();
    }
  });
});

describe("ywave-ai-video-mcp (Content-Length stdio with UTF-8)", () => {
  it("handles Content-Length framing accurately with multi-byte Chinese prompts", async () => {
    const client = new McpClient("content-length");
    try {
      const init = await client.request("initialize", {
        protocolVersion: "2024-11-05",
        capabilities: {},
        clientInfo: { name: "lsp-frame-client", version: "1.0.0" },
      });
      assert.equal(init.result.protocolVersion, "2024-11-05");
      assert.equal(init.result.serverInfo.name, "ywave-ai-video-mcp");

      const snip = parseToolJson(
        await client.request("tools/call", {
          name: "generate_api_snippet",
          arguments: {
            language: "curl",
            protocol: "new_api",
            region: "china",
            model_id: "model-392334768842175204",
            prompt: "晨雾竹林航拍镜头，电影级光线，缓慢推进",
          },
        })
      );
      assert.equal(snip.base_url, "https://yw.ljvideo.cn/api/compat/v1");
      assert.ok(snip.code.includes("晨雾竹林航拍镜头"));
      assert.ok(snip.code.includes("Authorization: Bearer $YWAVE_API_KEY"));
    } finally {
      await client.close();
    }
  });
});
