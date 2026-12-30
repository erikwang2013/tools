<template>
  <div class="page docs-page">
    <article class="docs-article" v-html="html"></article>
  </div>
</template>

<script>
const zh = `
<h1>本地 Agent 文档与下载</h1>
<p>本地 Agent 是一个只监听本机回环地址（<code>ws://127.0.0.1:3567/agent</code>）的小型 WebSocket 服务，为浏览器无法直接打开的协议（TCP/UDP、Modbus、OPC UA、Kafka 等）提供本机代理，也可在内网调试时绕过 CORS。</p>
<div class="docs-actions"><a class="docs-button" href="/downloads/all-fc-agent.zip" download>下载本地 Agent 压缩包</a><span>包含 Windows / macOS / Linux / 鸿蒙 启动脚本，约 100 KB</span></div>
<h2>一键启动（Windows / macOS / Linux / 鸿蒙）</h2>
<p>下载并解压 <code>all-fc-agent.zip</code>，按系统运行对应脚本。首次运行会自动安装依赖（需要 Node.js 18+ 与网络）：</p>
<table>
<tr><th>系统</th><th>脚本</th><th>操作</th></tr>
<tr><td>Windows</td><td><code>start-windows.bat</code></td><td>解压后双击即可</td></tr>
<tr><td>macOS</td><td><code>start-macos.command</code></td><td>双击；首次被系统拦截时右键 → 打开，或在终端执行 <code>bash start-macos.command</code></td></tr>
<tr><td>Linux</td><td><code>start-linux.sh</code></td><td>终端执行 <code>bash start-linux.sh</code></td></tr>
<tr><td>鸿蒙 HarmonyOS</td><td><code>start-harmony.sh</code></td><td>在提供 Node.js 18+ 的终端环境（开发者终端 / Linux 兼容环境）执行 <code>sh start-harmony.sh</code></td></tr>
</table>
<p>启动成功后终端会打印监听地址、随机 Token 与允许的来源：</p>
<pre>All-FC Agent listening on ws://127.0.0.1:3567/agent
Token: &lt;随机十六进制&gt;
Allowed origins: https://tools.erik.xyz, http://localhost:3000, http://127.0.0.1:3000</pre>
<h2>连接到网站</h2>
<ol>
<li>打开<a href="/settings">设置 → 本地 Agent</a>。</li>
<li>URL 保持默认 <code>ws://127.0.0.1:3567/agent</code>，粘贴终端打印的 Token。</li>
<li>点击<strong>连接</strong>；连接成功后可回到<a href="/protocols">协议实验台</a>使用需要 Agent 的协议，或在 CORS 被拦截时点击“Retry via Agent”。</li>
</ol>
<p>除非传入 <code>--token</code>，Token 每次启动都会重新生成，重启后需重新粘贴。可用参数：<code>--port</code>、<code>--origin</code>、<code>--token</code>、<code>--config</code>（详见包内 README.md）。</p>
<h2>手动运行（开发者）</h2>
<pre>npm --prefix agent install
npm run agent</pre>
<p>或解压后在目录中执行 <code>node index.js --port 3567 --token mytoken</code>。MCP stdio 服务器在包内 <code>config.json</code> 中配置（复制 <code>config.example.json</code> 修改）；页面不会发送文件路径或命令。</p>
<h2>浏览器权限</h2>
<p>当网站从非本机地址访问（如 <code>https://tools.erik.xyz</code>）时，Chrome / Edge 会弹出 <strong>Local Network Access</strong> 权限提示，请选择允许；被拒绝后可在站点设置中重新开启（Chrome 145+ 位于“应用在设备上 → 本地网络”）。从 localhost / 127.0.0.1 访问时通常不会提示。Firefox 为尽力支持，Safari 不支持 Agent 协议。</p>
<h2>安全边界</h2>
<ul>
<li>控制面（HTTP / WebSocket）只绑定 <code>127.0.0.1</code>，<code>--host</code> 只接受回环地址。</li>
<li>每个 WebSocket 连接必须来自白名单 Origin（tools.erik.xyz、localhost:3000、127.0.0.1:3000，可用 <code>--origin</code> 追加），首帧必须携带 Token，否则回复 <code>auth:fail</code> 并以 4001 关闭。</li>
<li>UDP 数据套接字对回环目标绑定 127.0.0.1，对局域网目标绑定 0.0.0.0 以便接收回复。</li>
<li>页面不会向 Agent 发送文件路径或命令；MCP stdio 只能启动 config.json 中定义的服务器。</li>
</ul>
<h2>常见问题</h2>
<ul>
<li><strong>端口被占用</strong>：用 <code>--port 3568</code> 另选端口，并在设置里同步修改 URL。</li>
<li><strong>连接失败 / Token 错误</strong>：Agent 重启后 Token 会变化，请重新粘贴；确认设置中的 URL 与终端输出一致。</li>
<li><strong>首次启动失败</strong>：确认已安装 Node.js 18+ 且可访问 npm 源；离线环境可先在有网机器解压并执行一次 <code>npm ci --omit=dev</code>，再把整个目录拷贝过去。</li>
<li><strong>页面提示协议不可用</strong>：该协议的依赖未安装完成，重新运行启动脚本并等待依赖安装结束。</li>
</ul>
<p>相关文档：<a href="/docs/protocol-lab">协议实验台文档</a> · <a href="/guide">使用指南</a> · <a href="/protocols">协议实验台</a></p>
`

const en = `
<h1>Local Agent docs &amp; download</h1>
<p>The local Agent is a small WebSocket service that listens on loopback only (<code>ws://127.0.0.1:3567/agent</code>). It proxies protocols a browser cannot open directly (TCP/UDP, Modbus, OPC UA, Kafka, ...) on your machine, and can also bypass CORS for intranet debugging.</p>
<div class="docs-actions"><a class="docs-button" href="/downloads/all-fc-agent.zip" download>Download the agent bundle</a><span>Includes Windows / macOS / Linux / HarmonyOS start scripts (~100 KB)</span></div>
<h2>One-click start (Windows / macOS / Linux / HarmonyOS)</h2>
<p>Download and unzip <code>all-fc-agent.zip</code>, then run the script for your system. The first run installs dependencies automatically (requires Node.js 18+ and network access):</p>
<table>
<tr><th>System</th><th>Script</th><th>How</th></tr>
<tr><td>Windows</td><td><code>start-windows.bat</code></td><td>Double-click after extracting</td></tr>
<tr><td>macOS</td><td><code>start-macos.command</code></td><td>Double-click; if blocked, right-click → Open, or run <code>bash start-macos.command</code></td></tr>
<tr><td>Linux</td><td><code>start-linux.sh</code></td><td>Run <code>bash start-linux.sh</code> in a terminal</td></tr>
<tr><td>HarmonyOS</td><td><code>start-harmony.sh</code></td><td>Run <code>sh start-harmony.sh</code> in a terminal that provides Node.js 18+ (developer terminal / Linux-compatible environment)</td></tr>
</table>
<p>When started, the terminal prints the URL, a random token and the allowed origins:</p>
<pre>All-FC Agent listening on ws://127.0.0.1:3567/agent
Token: &lt;random hex&gt;
Allowed origins: https://tools.erik.xyz, http://localhost:3000, http://127.0.0.1:3000</pre>
<h2>Connect from the site</h2>
<ol>
<li>Open <a href="/settings">Settings → Local Agent</a>.</li>
<li>Keep the default URL <code>ws://127.0.0.1:3567/agent</code> and paste the printed token.</li>
<li>Click <strong>Connect</strong>. You can then use Agent-backed protocols in the <a href="/protocols">Protocol Lab</a>, or click "Retry via Agent" when CORS blocks a request.</li>
</ol>
<p>Unless you pass <code>--token</code>, a new token is generated on every start — paste the new one after each restart. Options: <code>--port</code>, <code>--origin</code>, <code>--token</code>, <code>--config</code> (see README.md inside the bundle).</p>
<h2>Manual start (developers)</h2>
<pre>npm --prefix agent install
npm run agent</pre>
<p>Or from the extracted folder run <code>node index.js --port 3567 --token mytoken</code>. MCP stdio servers are configured in <code>config.json</code> (copy <code>config.example.json</code>); the page never sends file paths or commands to the Agent.</p>
<h2>Browser permission</h2>
<p>When the site is served from a non-loopback origin (for example <code>https://tools.erik.xyz</code>), Chrome and Edge show a <strong>Local Network Access</strong> prompt — choose Allow. If dismissed, re-enable it in site settings (Chrome 145+ lists it under Apps on device → Local Network). Pages served from localhost / 127.0.0.1 are normally exempt. Firefox is best-effort; Safari is not a supported target for agent protocols.</p>
<h2>Security boundary</h2>
<ul>
<li>The control plane (HTTP / WebSocket) binds <code>127.0.0.1</code> only; <code>--host</code> accepts loopback addresses only.</li>
<li>Every WebSocket upgrade must come from an allowlisted Origin (tools.erik.xyz, localhost:3000, 127.0.0.1:3000; add more with <code>--origin</code>) and the first frame must carry the token, otherwise the agent replies <code>auth:fail</code> and closes with 4001.</li>
<li>UDP data sockets bind 127.0.0.1 for loopback targets and 0.0.0.0 for LAN targets so replies can be received.</li>
<li>The page never sends file paths or commands to the agent; MCP stdio servers can only be those defined in config.json.</li>
</ul>
<h2>FAQ</h2>
<ul>
<li><strong>Port already in use</strong>: start with <code>--port 3568</code> and update the URL in Settings.</li>
<li><strong>Connection failed / invalid token</strong>: the token changes on every agent restart — paste the new one and confirm the URL matches the terminal output.</li>
<li><strong>First start failed</strong>: make sure Node.js 18+ is installed and the npm registry is reachable; for offline machines, extract and run <code>npm ci --omit=dev</code> once on a networked machine, then copy the whole folder.</li>
<li><strong>"Protocol unavailable" in the UI</strong>: dependency installation did not finish — rerun the start script and wait for it to complete.</li>
</ul>
<p>Related docs: <a href="/docs/protocol-lab">Protocol Lab docs</a> · <a href="/guide">Guide</a> · <a href="/protocols">Protocol Lab</a></p>
`

export default {
  computed: {
    html() {
      return this.$i18n.locale === "cn" ? zh : en
    },
  },
}
</script>
