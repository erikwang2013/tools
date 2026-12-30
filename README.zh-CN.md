<div align="center">
  <a href="https://tools.erik.xyz"><img src="static/logo.png" alt="All-FC logo" height="160"></a>
  <br>
  <br>
  <p>
    <b>免费、快速、美观的 API 请求构建工具</b>
  </p>
  <p>
     <i>Postman 的网页替代方案 —— 帮你更快地创建请求，节省宝贵的开发时间。</i>
  </p>
  <p>

  [![Website](https://img.shields.io/website?url=https%3A%2F%2Ftools.erik.xyz&label=website)](https://tools.erik.xyz) [![GitHub release](https://img.shields.io/github/release/erikwang2013/tools/all?logo=GitHub)](https://github.com/erikwang2013/tools/releases/latest) [![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

  </p>
  <p>
    <sub>维护于 <a href="https://github.com/erikwang2013/tools">erikwang2013/tools</a></sub>
  </p>
</div>

**语言 / Language:** [English](README.md) | **简体中文**

---

**文档：_[使用指南](https://tools.erik.xyz/guide)、[协议实验台文档](https://tools.erik.xyz/docs/protocol-lab)、[本地 Agent 文档与下载](https://tools.erik.xyz/docs/agent)、[关于](https://tools.erik.xyz/about)_**

<div align="center">
  <br>
  <img src="static/images/screenshot1.png" alt="Screenshot1" width="100%">
  <br>
</div>

### 特性 ✨

❤️ **轻量**：极简的界面设计 —— 简单的设计就是最好的设计。

⚡️ **快速**：实时发送请求、获取/复制响应 —— 快的软件就是最好的软件。

**请求方法：**
 - `GET` - 获取 REST API 资源信息
 - `HEAD` - 获取与 GET 请求相同的响应头，但不返回响应体
 - `POST` - 创建 REST API 资源
 - `PUT` - 更新 REST API 资源
 - `DELETE` - 删除 REST API 资源或相关组件
 - `CONNECT` - 与目标资源标识的服务器建立隧道
 - `OPTIONS` - 描述目标资源的通信选项
 - `TRACE` - 沿目标资源路径执行消息回环测试
 - `PATCH` - 对 REST API 资源做部分修改
 - `<自定义>` - 部分 API 会使用自定义请求方法（如 `LIST`），可直接输入自定义方法

🌈 **个性化**：背景、前景和强调色可自由搭配 —— 自定义即自由。[立即定制 ✨](https://tools.erik.xyz/settings)。

**自定义项：**
 - 主题：Kinda Dark（默认）、Clearly White、Just Black 和跟随系统
 - 强调色：绿色（默认）、黄色、粉色、红色、紫色、橙色、青色和蓝色
 - 多色标题开关

_自定义主题保存在本地存储中_

🔥 **PWA**：可作为 [PWA](https://developers.google.com/web/progressive-web-apps) 安装到设备上。

**特性：**
 - 通过 [Service Workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API) 缓存静态资源
 - 添加到主屏幕
 - 桌面端 PWA

🚀 **请求**：即时获取接口响应。

 - 选择 `方法`
 - 输入 `URL` 和 `路径`
 - 发送

**特性：**
 - 复制/分享公开的 “Share URL”
 - 为 `JavaScript XHR`、`Fetch` 和 `cURL` 生成请求代码
 - 将生成的请求代码复制到剪贴板
 - 导入 `cURL`
 - 为请求添加标签

🔌 **WebSocket**：通过单个 TCP 连接建立全双工通信通道。

 - 收发数据
 - Basic 和 Bearer Token 认证

📡 **Server Sent Events**：通过 HTTP 连接接收服务器的更新流，无需轮询。

🌩 **Socket.IO**：与 Socket.IO 服务器收发数据，Socket.IO 是流行的 WebSocket 方案。

🦟 **MQTT**：订阅和发布 MQTT Broker 的主题。

🔮 **GraphQL**：GraphQL 是一种 API 查询语言，也是用现有数据执行查询的运行时。

 - 设置端点并获取 schema
 - 多栏文档
 - 设置自定义请求头
 - 查询 schema
 - 获取查询响应

🔐 **认证**：用于标识最终用户。

**类型：**
 - None
 - Basic
 - Bearer Token
 - OAuth 2.0
 - OIDC Access Token/PKCE（Proof Key for Code Exchange）

📢 **请求头**：描述请求体的发送格式。

 - 添加或移除请求头列表

📫 **参数**：使用请求参数设置请求中的可变部分。

📃 **请求体**：用于通过 REST API 收发数据。

**选项：**
 - 设置 `Content Type`
 - 添加或移除参数列表
 - 在键值对和 RAW 输入之间切换参数列表

👋 **响应**：包含状态行、响应头和消息/响应体。

 - 复制响应到剪贴板
 - 将响应下载为文件
 - 预览 HTML 响应

⏰ **历史记录**：请求记录保存在本地存储中，一键即可复用。

**字段：**
 - 收藏星标
 - 标签
 - 方法
 - 状态码
 - URL
 - 路径
 - 时间戳
 - 耗时
 - 前置请求脚本

_历史记录可按任意字段排序_

_历史记录可逐条删除或全部清空_

📁 **集合**：用集合和文件夹组织你的 API 请求，一键复用。

**选项：**
 - 创建任意数量的集合、文件夹和请求
 - 编辑、删除、移动、导出、导入和替换

_集合保存在本地存储中_

🌐 **代理**：在设置中开启代理模式，访问被屏蔽的 API。

**特性：**
 - 隐藏你的 IP 地址
 - 解决 [CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)（跨源资源共享）问题
 - 访问非 HTTPS（`http://`）的 API
 - 使用自定义代理 URL

_本项目不提供公共代理服务，请在设置中填写自己的代理 URL。_

📜 **前置请求脚本 β**：与请求关联、在请求发送前执行的代码片段。

**使用场景：**
 - 在请求头中包含时间戳
 - 在 URL 参数中发送随机字母数字字符串

_使用前置请求脚本的请求会在历史记录中标识_

📄 **API 文档**：轻松、快速地创建和分享动态 API 文档。

**用法：**
 1. 将请求添加到集合和文件夹
 2. 导出集合，方便与团队其他成员分享 API
 3. 导入集合，随手生成文档

⌨️ **键盘快捷键**：为效率而优化。

**快捷键：**
 - 发送请求 <kbd>Ctrl</kbd> + <kbd>G</kbd>
 - 保存到集合 <kbd>Ctrl</kbd> + <kbd>S</kbd>
 - 复制请求链接 <kbd>Ctrl</kbd> + <kbd>K</kbd>
 - 重置请求 <kbd>Ctrl</kbd> + <kbd>L</kbd>

🌎 **国际化（i18n）β**：在**简体中文**与**English**之间即时切换。

 1. 滚动到页面底部
 2. 点击“选择语言”图标按钮
 3. 从菜单中选择语言；界面文字、标题和 `<html lang>` 会立即更新，选择结果保存在本地存储中

_翻译文件位于 `lang/zh-CN.json` 和 `lang/en-US.json`，缺失的词条会回退为英文。_

_**欢迎通过 Pull Request 向本仓库提交翻译。**_

📦 **附加组件（原 Postwoman 项目）**：以下附加组件来自原 Postwoman 项目，并非由本分支维护。

 - **[Proxy β](https://github.com/postwoman-io/postwoman-proxy)** - 为 Postwoman 创建的简单代理服务器
 - **[CLI β](https://github.com/postwoman-io/postwoman-cli)** - Postwoman 的命令行方案
 - **浏览器扩展** - 简化访问 Postwoman 的浏览器扩展

   [![Firefox](https://raw.github.com/alrra/browser-logos/master/src/firefox/firefox_16x16.png) **Firefox**](https://addons.mozilla.org/en-US/firefox/addon/postwoman) &nbsp;|&nbsp; [![Chrome](https://raw.github.com/alrra/browser-logos/master/src/chrome/chrome_16x16.png) **Chrome**](https://chrome.google.com/webstore/detail/postwoman-extension-for-c/amknoiejhlmhancpahfcfcfhllgkpbld) ([GitHub](https://github.com/AndrewBastin/postwoman-extension))

   >**扩展可解决 `CORS` 问题。**

_附加组件由 **[Official Postwoman Organization](https://github.com/postwoman-io)** 开发和维护。_

✅ **请求后测试 β**：编写与请求关联、在收到响应后执行的测试。

**使用场景：**
 - 将状态码作为整数校验
 - 过滤响应头
 - 解析响应数据

🌱 **环境**：环境变量让你可以存储并复用请求和脚本中的值。

**使用场景：**
 - 把值存入变量后，可以在整个请求部分引用它
 - 需要更新值时，只需修改一处
 - 使用变量能提高工作效率，减少出错概率

**更多内容请查看 [使用指南](https://tools.erik.xyz/guide)。**

## 在线体验 🚀 [![Website](https://img.shields.io/website?url=https%3A%2F%2Ftools.erik.xyz&label=website)](https://tools.erik.xyz)

[tools.erik.xyz](https://tools.erik.xyz)

## 使用方法 💡

1. 选择请求 `方法`
2. 输入你的 API `URL` 和 `路径`
3. 发送请求
4. 获取响应

完成！

## 文档 📚

所有指南和参考页面都在站内，无需跳转外部文档：

- [使用指南](https://tools.erik.xyz/guide) — 快速开始、实时调试、协议实验台教程、本地 Agent、集合与快捷键
- [协议实验台文档](https://tools.erik.xyz/docs/protocol-lab) — 协议分组、浏览器直连与 Agent 说明、字段与子集限制
- [本地 Agent 文档与下载](https://tools.erik.xyz/docs/agent) — Windows / macOS / Linux / 鸿蒙 一键启动脚本与常见问题
- [关于](https://tools.erik.xyz/about) — 项目介绍、参考资料与开源致谢

## 协议实验台 🧪

`/protocols` 下的协议实验台是面向非 HTTP 协议的通用工作台，内置完整目录：HTTP 家族（SOAP、JSON-RPC、XML-RPC、OData、HTTP 二进制、HTTP/2、HTTP/3）、浏览器实时协议（HLS、WebRTC、STOMP/XMPP/SIP）、原始传输（TCP、UDP、原始套接字、Unix 套接字、RTSP、RTMP、RTP/RTCP、ISO 8583）、RPC 与消息（gRPC、Dubbo、Thrift、Hessian、AMQP、Kafka、STOMP-TCP）以及 IoT/工业协议（CoAP、LwM2M、OPC UA、Modbus、DNP3、IEC 104、BACnet/IP）。

其中 14 个协议由浏览器直接连接：HTTP 家族（含 HTTP/2、HTTP/3，由浏览器在 HTTPS 下自动协商；受 CORS 限制）、HLS、WebRTC、STOMP/XMPP/SIP over WebSocket、远程 MCP/A2A。其余 24 个原始协议（TCP/UDP、原始套接字、RTSP/RTMP/RTP/RTCP、ISO 8583、gRPC、Dubbo、Thrift、Hessian、AMQP、Kafka、STOMP-TCP、CoAP、LwM2M、OPC UA、Modbus、DNP3、IEC 104、BACnet/IP、Webhooks、MCP stdio）通过下方的本地 Agent 运行，因为浏览器无法打开原始 TCP/UDP 套接字。完整教程、字段说明与限制见站内[协议实验台文档](https://tools.erik.xyz/docs/protocol-lab)（仓库内同步维护 [docs/protocol-lab.md](docs/protocol-lab.md)）。Agent 的本地 CPU 处理预算为 p99 < 10 ms（`npm run bench:agent`）；墙钟时间单独报告，不含外部网络/Broker/设备耗时。

## 本地 Agent 🤖

一个轻量 WebSocket Agent，为协议实验台提供原始 TCP/UDP 套接字能力。它只监听回环地址，并用 token 校验每个连接。

### 下载与一键启动（Windows / macOS / Linux / 鸿蒙）

1. 下载 [`all-fc-agent.zip`](https://tools.erik.xyz/downloads/all-fc-agent.zip) —— 站点构建时会生成到 `static/downloads/`（也可自行运行 `npm run build:agent-package`）。
2. 解压后按系统运行对应脚本：`start-windows.bat`（双击）、`start-macos.command`（双击，或 `bash start-macos.command`）、`start-linux.sh`（`bash start-linux.sh`）、`start-harmony.sh`（在提供 Node.js 18+ 的鸿蒙终端环境中执行 `sh start-harmony.sh`）。
3. 首次运行会自动安装依赖（`npm ci --omit=dev`）；需要 Node.js 18+。
4. 把终端打印的 token 粘贴到 **设置 → 本地 Agent**，点击 **连接**。

详细步骤、安全说明与常见问题见[本地 Agent 文档](https://tools.erik.xyz/docs/agent)。

**应用和 Agent 都请使用 Node 18**：Nuxt 2.12 的 `esm` 加载器在 Node 20+ 会失败（`package.json` 声明 `>=18`）。仓库的 `.nvmrc` 固定为 18，`nvm use 18` 即可同时覆盖应用和 Agent。

```bash
npm --prefix agent install   # Agent 有独立依赖（ws）
npm run agent                # ws://127.0.0.1:3567/agent
```

启动后会打印 URL、随机 token 和允许的来源：

```
All-FC Agent listening on ws://127.0.0.1:3567/agent
Token: <random hex>
Allowed origins: https://tools.erik.xyz, http://localhost:3000, http://127.0.0.1:3000
```

打开 **设置 → 本地 Agent**，保持默认 URL，粘贴打印出的 token 并点击 **连接**。除非传入 `--token`，token 每次启动都会重新生成，重启后需重新粘贴。选项（`--port`、`--origin`、`--token`、`--config`）见 [agent/README.md](agent/README.md)。

**浏览器权限。** 当应用从非回环来源访问（例如已部署的 HTTPS 站点）时，Chrome 和 Edge 会用 **Local Network Access** 权限拦截回环连接。请选择允许；如果不小心关闭了，可在站点设置中重新开启（Chrome 145+ 位于 **Apps on device → Local Network**）并刷新页面。从 `localhost`/`127.0.0.1` 提供的页面本身就是回环，通常不会弹出提示。Firefox 为尽力支持且取决于版本；Safari 不是 Agent 协议的目标浏览器。

**安全边界。**

- Agent 的控制面（HTTP/WebSocket）只绑定 `127.0.0.1`；`--host` 不接受其他值。UDP 会话的数据套接字对回环目标绑定 `127.0.0.1`，对局域网目标绑定通配地址（`0.0.0.0`），这样才能收到对方回复。
- 每个 WebSocket 升级请求的 Origin 都必须精确匹配白名单（`https://tools.erik.xyz`、`http://localhost:3000`、`http://127.0.0.1:3000`；可用 `--origin` 追加）。升级后第一帧必须携带打印的 token，否则 Agent 回复 `auth:fail` 并以 4001 关闭连接。
- 页面从不会向 Agent 发送文件路径或命令。
- MCP stdio 服务器从 `agent/config.json`（或 `--config`；可复制 `agent/config.example.json`）读取，页面只能按名称选择；命令、参数和环境变量都留在该文件中。远程 MCP 与 A2A 直接从浏览器发起。

## 构建所用技术 🔧

* [Chromium](https://github.com/chromium/chromium) - 感谢它如此之快！
* HTML - 用于 Web 框架
* CSS - 用于组件样式
* JavaScript - 用于创造魔法！
* [Vue](https://vuejs.org/) - 为 JavaScript 魔法加持！
* [Nuxt](https://nuxtjs.org/) - 为 Vue 魔法加持！

## 开发 👷

#### 使用基于浏览器的开发环境：

[![Open in Gitpod](https://gitpod.io/button/open-in-gitpod.svg)](https://gitpod.io/#https://github.com/erikwang2013/tools)

#### 或使用本地开发环境：

请使用 **Node 18**（Nuxt 2.12 的 `esm` 加载器在 Node 20+ 会崩溃；`engines` 声明 `>=18`）。仓库的 `.npmrc` 已为 Node 18 上的 webpack 4 设置 `--openssl-legacy-provider`。

1. 使用 git [克隆本仓库](https://help.github.com/en/articles/cloning-a-repository)。
2. 在克隆的目录（通常是 `all-fc`）中运行 `npm ci` 安装依赖。
3. 运行 `npm run dev` 启动开发服务器。
4. 在浏览器中打开 [http://localhost:3000](http://localhost:3000) 查看开发站点。

#### 或使用 docker-compose：

1. 使用 git [克隆本仓库](https://help.github.com/en/articles/cloning-a-repository)。
2. 运行 `docker-compose up`
3. 在浏览器中打开 [http://localhost:3000](http://localhost:3000) 查看静态构建。

## Docker 🐳

```bash
#构建静态镜像
docker build -t all-fc:latest .

#运行
docker run -p 3000:80 all-fc:latest
```

镜像内置 `nginx.conf`，包含 HSTS、CSP、`X-Content-Type-Options`、`Referrer-Policy`、`Permissions-Policy` 和 `X-Frame-Options`。如果把 `dist/` 部署到已有的 nginx 主机，请把 `nginx.conf` 中的 `add_header` 指令合并到该虚拟主机配置中。

## 发布 🏷️

1. 使用 git [克隆本仓库](https://help.github.com/en/articles/cloning-a-repository)。
2. 用 `npm ci` 安装依赖（Node 18）。
3. 用 `npm run generate` 构建静态文件（同时生成 `static/downloads/all-fc-agent.zip`）。
4. 构建产物位于 `./dist`。

## 贡献 🍰

请阅读 [CONTRIBUTING](CONTRIBUTING.md) 了解 [CODE OF CONDUCT](CODE_OF_CONDUCT.md) 以及向我们提交 pull request 的流程。

## 版本管理 🔖 [![GitHub release](https://img.shields.io/github/release/erikwang2013/tools/all?logo=GitHub)](https://github.com/erikwang2013/tools/releases/latest)

本项目遵循 [语义化版本规范](https://semver.org)。可用版本请查看[本仓库的 releases](https://github.com/erikwang2013/tools/releases)。

## 更新日志 📝

详见 [CHANGELOG](CHANGELOG.md)。

## 作者 🔮

### 维护者

* **[erikwang2013](https://github.com/erikwang2013)** - *All-FC 维护者*

All-FC 基于 [Postwoman](https://github.com/liyasthomas/postwoman)（作者 [Liyas Thomas](https://github.com/liyasthomas) 及其[贡献者](https://github.com/liyasthomas/postwoman/graphs/contributors)）修改而来，原项目的署名归原作者与贡献者所有。

## 贡献者

欢迎向本仓库提交贡献。[[参与贡献](CONTRIBUTING.md)]

查看本仓库的 [GitHub 贡献者](https://github.com/erikwang2013/tools/graphs/contributors)。

## 许可证 📄

本项目基于 [MIT License](https://opensource.org/licenses/MIT) 授权 —— 详见 [LICENSE](LICENSE) 文件。

## 致谢 🙏

* 原始 Postwoman 项目：[Liyas Thomas](https://github.com/liyasthomas) 及其[贡献者](https://github.com/liyasthomas/postwoman/graphs/contributors)
* 感谢所有代码被参考或使用的作者
* 灵感来源：
  * [Dribbble](https://dribbble.com)

## 徽章

<table>
<tr>
<th>预览</th>
<th>Markdown 代码</th>
</tr>
<tbody>
<tr>
<td align="center" width="200px"><a href="https://tools.erik.xyz"><br/><img src="https://img.shields.io/badge/Tested_on-All--FC-202124"/></a><br/><sub>Default<sub></td>
<td><code>[![All-FC](https://img.shields.io/badge/Tested_on-All--FC-202124)](https://tools.erik.xyz)</code></td>
</tr>
<tr>
<td align="center" width="200px"><a href="https://tools.erik.xyz"><br/><img src="https://img.shields.io/badge/Tested_on-All--FC-success"/></a><br/><sub>Success<sub></td>
<td><code>[![All-FC](https://img.shields.io/badge/Tested_on-All--FC-success)](https://tools.erik.xyz)</code></td>
</tr>
<tr>
<td align="center" width="200px"><a href="https://tools.erik.xyz"><br/><img src="https://img.shields.io/badge/Tested_on-All--FC-critical"/></a><br/><sub>Critical<sub></td>
<td><code>[![All-FC](https://img.shields.io/badge/Tested_on-All--FC-critical)](https://tools.erik.xyz)</code></td>
</tr>
<tr>
<td align="center" width="200px"><a href="https://tools.erik.xyz"><br/><img src="https://img.shields.io/badge/Tested_on-All--FC-blueviolet"/></a><br/><sub>Custom<sub></td>
<td><code>[![All-FC](https://img.shields.io/badge/Tested_on-All--FC-blueviolet)](https://tools.erik.xyz)</code></td>
</tr>
<tr>
<td align="center" width="200px"><a href="https://tools.erik.xyz"><br/><img src="https://img.shields.io/badge/your_text-All--FC-hex_color_code"/></a><br/><sub>Customize<sub></td>
<td><code>[![All-FC](https://img.shields.io/badge/your_text-All--FC-hex_color_code)](https://tools.erik.xyz)</code></td>
</tr>
</tbody>
</table>

<div align="center">
  <h3>Happy Coding ❤︎</h3>
</div>
