# ywave-ai-video-mcp

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-yuanweizhang94-crypto-ywave-ai-video-mcp-2f91f784/badge.svg)](https://www.tensorblock.co/mcp/servers/github-yuanweizhang94-crypto-ywave-ai-video-mcp-2f91f784)

[![MCP Server](https://img.shields.io/badge/MCP-stdio%20%7C%20Zero%20Deps-blue)](https://modelcontextprotocol.io)
[![Glama MCP Server](https://glama.ai/mcp/servers/yuanweizhang94-crypto/ywave-ai-video-mcp/badges/score.svg)](https://glama.ai/mcp/servers/yuanweizhang94-crypto/ywave-ai-video-mcp)
[![Node >= 18](https://img.shields.io/badge/Node-%3E%3D18.0-brightgreen)](https://nodejs.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![YWave API Docs](https://img.shields.io/badge/YWave%20API%20Docs-No%20Login-orange)](https://yw.ljvideo.cn/api-docs?utm_source=mcp_github&utm_campaign=ywave_mcp_dec23)
[![Live Model Catalog](https://img.shields.io/badge/Models-Live%20Pricing-indigo)](https://yw.ljvideo.cn/models?utm_source=mcp_github&utm_campaign=ywave_mcp_dec23)

> **Global Developers (Outside China):** Need an API key for **Seedance 2.6, Kling 4.5, HappyWan 45s & PixVerse V7 (44 models)** without a China phone number or ICP license? Global accelerated endpoint (`https://api.lingjingcz.com/api/open/v1`), pay-as-you-go from **$15** (USDT / PayPal, no monthly expiry, auto-refund on failed jobs) → **[Get Global API Key Pack](https://ai.gptyw.pro/video-api.html?utm_source=github&utm_medium=readme&utm_campaign=ywave_mcp)**

Zero-dependency **Model Context Protocol (MCP)** server for AI coding assistants (Cursor, Claude Desktop, Windsurf, Cline) to compare live AI video generation API pricing, estimate short-drama production budgets, query live model availability on [**YWave (`yw.ljvideo.cn`)**](https://yw.ljvideo.cn/?utm_source=mcp_github&utm_campaign=ywave_mcp_dec23), and generate runnable **Native Open API / New API / Volcengine Ark** integration snippets.

> **中文简介**：零 npm 依赖的 Node.js ESM MCP 服务，让 Cursor、Claude Desktop、Windsurf、Cline 等 AI 编程工具直接调用：**Seedance 2.6 / HappyWan / PixVerse V7 / Kling 4.5 / MiniMax-H3 / 香蕉 3 (Banana 3)** 实时零售比价与官方云厂商基准对比、AI 短剧全流程预算估算、实时模型广场状态查询（`https://yw.ljvideo.cn/api/model-catalog` + 离线兜底）、以及三协议（原生 / New API / 火山方舟）可运行代码生成。
>
> - **免企业营业执照、免邀请码**，微信 / 支付宝 **¥10 起充**（¥1 = 1 积分永久不过期）
> - 平台确认失败任务**自动退积分**（¥0 成本），**5% 终身推荐返积分**已开启
> - 免登录 API 文档：[yw.ljvideo.cn/api-docs](https://yw.ljvideo.cn/api-docs?utm_source=mcp_github&utm_campaign=ywave_mcp_dec23) · 实时模型广场：[yw.ljvideo.cn/models](https://yw.ljvideo.cn/models?utm_source=mcp_github&utm_campaign=ywave_mcp_dec23)

---

## Glama MCP Server Listing

View and inspect this server on Glama: **[ywave-ai-video-mcp on Glama](https://glama.ai/mcp/servers/yuanweizhang94-crypto/ywave-ai-video-mcp)**.

On the Glama listing page, you can:
- browse the server's 4 tools and check its quality score
- test the server online using [MCP Inspector](https://glama.ai/mcp/inspector)

---

## Why Use This MCP Server?

- **Zero dependencies, instant startup**: Pure Node.js 18+ ESM. No `npm install` bloat, no build step, no API key required for pricing/budget/snippet tools.
- **Exact integer micro-yuan math**: All prices use integer micro-yuan (`1 CNY = 1,000,000 micro-yuan`) to eliminate floating-point rounding bugs in break-even checks and multi-episode budget rollups.
- **Dual stdio framing**: Automatically detects and mirrors both **newline-delimited JSON** (MCP 2024-11-05 / 2025-03-26+) and **Content-Length header framing** (legacy/LSP stdio clients).
- **Live catalog + offline snapshot**: `list_ywave_models` queries `https://yw.ljvideo.cn/api/model-catalog` in real time to surface live `ACTIVE` / `MAINTENANCE` status, falling back cleanly to the verified 2026-12-23 snapshot when offline.

---

## Quick Setup (Cursor / Claude Desktop / Windsurf / Cline)

Requires **Node.js 18+**. Run directly from GitHub with zero installation via `npx`:

```json
{
  "mcpServers": {
    "ywave-ai-video": {
      "command": "npx",
      "args": ["-y", "github:yuanweizhang94-crypto/ywave-ai-video-mcp"]
    }
  }
}
```

Or run a local clone:

```bash
git clone https://github.com/yuanweizhang94-crypto/ywave-ai-video-mcp.git
node /absolute/path/to/ywave-ai-video-mcp/src/server.mjs
```

### Client Config Paths

| Client | Config File |
| :--- | :--- |
| **Cursor** | `~/.cursor/mcp.json` (or `.cursor/mcp.json` in workspace) |
| **Claude Desktop (macOS)** | `~/Library/Application Support/Claude/claude_desktop_config.json` |
| **Claude Desktop (Windows)** | `%APPDATA%\Claude\claude_desktop_config.json` |
| **Windsurf** | `~/.codeium/windsurf/mcp_config.json` |
| **Cline (VS Code)** | Cline MCP Settings JSON (`mcpServers` block) |

### Local Configuration Example

```json
{
  "mcpServers": {
    "ywave-ai-video": {
      "command": "node",
      "args": ["/absolute/path/to/ywave-ai-video-mcp/src/server.mjs"]
    }
  }
}
```

> Note: This MCP server never needs or stores your `YWAVE_API_KEY`. Generated code snippets read `YWAVE_API_KEY` from your runtime environment.

---

## Available MCP Tools (4 Tools)

| Tool | Purpose | Key Inputs |
| :--- | :--- | :--- |
| `compare_ai_video_pricing` | Rank eligible YWave models (per-second vs per-run) for a clip duration & resolution, show break-even routing tips, and compare against Volcengine & Alibaba Cloud Bailian official rates. | `duration_seconds`, `resolution` (`480P`/`720P`/`768P`/`1080P`), `family`, `include_reference_video`, `include_maintenance` |
| `estimate_short_drama_budget` | Calculate total CNY & approx USD budget for a multi-episode short drama or ad batch, auto-splitting shots exceeding a model's max duration, adding keyframe images & retake multiplier, and suggesting a ¥10-increment top-up. | `episode_count`, `episode_duration_seconds`, `shots_per_episode`, `keyframes_per_shot`, `retake_factor`, `resolution`, `family`, `prefer_flash`, `image_model`, `image_resolution`, `include_reference_video` |
| `list_ywave_models` | Fetch YWave's live public catalog (`https://yw.ljvideo.cn/api/model-catalog`) with live `ACTIVE`/`MAINTENANCE` status and clean offline fallback to the 2026-12-21 snapshot. Never exposes signed URLs. | `category` (`ALL`/`VIDEO`/`IMAGE`), `query`, `active_only`, `include_full_catalog`, `offline_only` |
| `generate_api_snippet` | Output runnable `python`, `node`, or `curl` snippets for Native Open API (`/api/open/v1`), New API (`/api/compat/v1`), or Volcengine Ark (`/api/compat/v3`) with `Idempotency-Key` and China/Global endpoints. | `language`, `protocol`, `region` (`china`/`global`), `model_id`, `duration_seconds`, `resolution`, `aspect_ratio`, `prompt` |

### Example Prompts to Try in Cursor / Claude

- *"Compare YWave pricing for a 30-second 720P Seedance 2.6 clip vs Volcengine official."*
- *"Estimate the budget for a 20-episode short drama, 60s per episode, 4 shots per episode, 1 keyframe per shot, 1.5x retake rate using 720P Flash + LJ image2.6 1K."*
- *"List all currently ACTIVE YWave video models that accept reference video."*
- *"Generate a Node.js Volcengine Ark global-acceleration snippet for `model-392400771926196214`."*

---

## Verified Public Retail Pricing Snapshot (2026-12-23, `1 Credit = ¥1 CNY`)

### Video Generation Models

| Model | Exact Live Model ID | Duration | YWave Public Retail Price | Official Benchmark & Routing Note |
| :--- | :--- | :--- | :--- | :--- |
| **Seedance 2.6 Flash Per-Second** | `model-392400771926196214` | 4–30s | **720P ¥0.115/s** (ref video same ¥0.115/s) | vs Volcengine official ~¥1.51/s (**>80% off, ~92.4% off**). Best Flash route for 4–24s. |
| **Seedance 2.6 Flash Per-Run** | `model-392334768842175204` | 4–30s | **720P ¥2.875/run** (no ref video) | Beats Flash per-second at **>=25s** (30s saves ¥0.575 vs per-sec). |
| **Seedance 2.6 Flagship Per-Second** | `model-392314331259042377` | 10–30s | **720P ¥0.3335/s** (no ref video) | *`MAINTENANCE` on live check 2026-12-23 — use Super Deal below or verify live via `list_ywave_models`.* |
| **Seedance 2.6 Super Deal Per-Run** | `model-1797839494588339` | 5–30s | **720P ¥5.175/run** (30 ref imgs + 10 ref vids + 10 ref audios) | Beats Flagship per-second at **>=16s** (16–30s). |
| **Seedance 2.6 Flagship Per-Run** | `model-392326527665961837` | 4–30s | **720P ¥8.625/run** (no ref video) | Beats Flagship per-second at **26–30s**. |
| **HappyWan Special Per-Second** | `model-388373234946412546` | 10–45s | **480P ¥0.092/s · 720P ¥0.161/s · 1080P ¥0.2875/s** | vs Alibaba Cloud Bailian official (**69%–81% off**). Ref video same price. |
| **HappyWan High-Quota Per-Second** | `model-179675078077178843` | 5–45s | **480P ¥0.138/s · 720P ¥0.299/s · 1080P ¥0.552/s** | Higher concurrency quota; ref video same price. |
| **HappyWan Per-Run** | `model-391156574416556714` | 5–45s | **480P ¥3.45/run · 720P ¥5.175/run** (no ref video) | Beats HappyWan Special per-second at **>=38s (480P)** / **>=33s (720P)**. |
| **PixVerse V7 Special** | `model-1797423901545409` | 10–60s | **480P ¥0.115/s · 720P ¥0.207/s · 1080P ¥0.345/s** | Up to **60s** single shot; 1080P is **~62% below ~¥0.90/s official**. |
| **Kling 4.5** | `model-390902319505469232` | 10–45s | **480P draft ¥0.184/s · 1080P ¥0.6325/s** | First/last frame support. **Workflow**: iterate in 480P draft → render final in 1080P. |
| **Seedance 2.5 Per-Second** | `model-380066518676792496` | 4–30s | **480P ¥0.2379/s · 720P ¥0.3289/s** | *Status `MAINTENANCE` on live catalog check 2026-12-23 — verify live via `list_ywave_models`.* |
| **MiniMax-H3 Special** | `model-1793543789907796` | 15s fixed | **768P ¥0.65/run** | Ultra-budget 15s clip. |

### Image & Keyframe Models

| Model | Exact Live Model ID | YWave Public Retail Price | Status (2026-12-23) |
| :--- | :--- | :--- | :--- |
| **Banana 3 (`香蕉 3`)** | `model-1796815661017002` | **1K ¥0.345 · 2K ¥0.46 · 4K ¥0.69** (up to 9 ref images) | `ACTIVE` |
| **Magic MJ (4-image grid)** | `model-389365808612900864` | **1K ¥0.575/run · 2K ¥0.92/run** | `MAINTENANCE` (verify live) |
| **LJ image2.6 (per image)** | `model-1793885493943591` | **1K ¥0.05 · 2K ¥0.075 · 4K ¥0.125** | `ACTIVE` |

---

## YWave Endpoints & Billing Terms

| Protocol | China Direct | Global Acceleration | Auth Header |
| :--- | :--- | :--- | :--- |
| **Native Open API** | `https://yw.ljvideo.cn/api/open/v1` | `https://api.lingjingcz.com/api/open/v1` | `X-API-Key: $YWAVE_API_KEY` |
| **New API / One-API** | `https://yw.ljvideo.cn/api/compat/v1` | `https://api.lingjingcz.com/api/compat/v1` | `Authorization: Bearer $YWAVE_API_KEY` |
| **Volcengine Ark** | `https://yw.ljvideo.cn/api/compat/v3` | `https://api.lingjingcz.com/api/compat/v3` | `Authorization: Bearer $YWAVE_API_KEY` |

- **No business license required** · **No invite code required**
- **¥10 minimum top-up** via WeChat Pay / Alipay (`1 Credit = ¥1 CNY`)
- **Credits never expire** · **Confirmed failed jobs auto-refunded**
- **5% lifetime referral credit program** active
- Always pass an `Idempotency-Key` header on generation requests and download outputs within **24 hours** of completion.

---

## 中文配置与使用说明

### 1. 快速接入（免安装）

将以下配置加入 Cursor（`~/.cursor/mcp.json`）、Claude Desktop、Windsurf 或 Cline 的 MCP 配置中：

```json
{
  "mcpServers": {
    "ywave-ai-video": {
      "command": "npx",
      "args": ["-y", "github:yuanweizhang94-crypto/ywave-ai-video-mcp"]
    }
  }
}
```

### 2. 四个核心工具

- **`compare_ai_video_pricing`**：输入时长、分辨率和模型家族，自动对比按秒与按次最省钱路由（如 Seedance 2.6 Flash 25–30 秒走按次 ¥2.875 更省、HappyWan 720P ≥33 秒走按次 ¥5.175 更省），并同步展示火山引擎 / 阿里云百炼官方参考价折扣。
- **`estimate_short_drama_budget`**：按集数、单集时长、每集镜头数、关键帧数量与重抽系数估算 AI 短剧/广告片总预算，自动拆分超长镜头并给出 10 元档位建议充值额。
- **`list_ywave_models`**：实时拉取 `https://yw.ljvideo.cn/api/model-catalog` 返回线上真实状态（`ACTIVE` / `MAINTENANCE`），断网或超时自动切换至 2026-12-23 核验快照兜底。
- **`generate_api_snippet`**：生成 Python / Node.js / cURL 代码，覆盖原生 `/api/open/v1`、New API `/api/compat/v1`、火山方舟 `/api/compat/v3` 三协议及国内/海外双加速线路，内置 `Idempotency-Key` 防重复扣费。

### 3. 本地测试

```bash
npm test
```

测试脚本会真实拉起 `node src/server.mjs` 子进程，通过 stdio 同时验证换行分隔 JSON 与 `Content-Length`（含中文多字节 UTF-8）两种 MCP 帧格式，并断言四个工具与错误边界。

---

## Links

- YWave Platform: [https://yw.ljvideo.cn](https://yw.ljvideo.cn/?utm_source=mcp_github&utm_campaign=ywave_mcp_dec23)
- Login-Free API Docs: [https://yw.ljvideo.cn/api-docs](https://yw.ljvideo.cn/api-docs?utm_source=mcp_github&utm_campaign=ywave_mcp_dec23)
- Live Model Catalog: [https://yw.ljvideo.cn/models](https://yw.ljvideo.cn/models?utm_source=mcp_github&utm_campaign=ywave_mcp_dec23)
- Seedance API Starter Kit: [yuanweizhang94-crypto/ywave-seedance-api-starter](https://github.com/yuanweizhang94-crypto/ywave-seedance-api-starter)
- Interactive Cost Calculator: [Seedance / HappyWan Cost Calculator](https://yuanweizhang94-crypto.github.io/seedance-2-5-cost-calculator/)

## License

[MIT](./LICENSE)
