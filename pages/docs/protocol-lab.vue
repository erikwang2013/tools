<template>
  <div class="page docs-page">
    <article class="docs-article" v-html="html"></article>
  </div>
</template>

<script>
const zh = `
<h1>协议实验台文档</h1>
<p>协议实验台位于 <a href="/protocols">/protocols</a>，为 38 个非 HTTP / 扩展协议提供统一的调试界面，分为 HTTP、浏览器实时、原始传输、RPC 与消息、物联网 / 工业、Agent 六组。</p>
<div class="docs-note"><strong>浏览器直连与本地 Agent：</strong>浏览器安全沙箱不能打开原始 TCP/UDP 套接字。HTTP 家族、WebSocket 类、HLS、WebRTC 等 14 个协议可以直接在浏览器里填写地址发送；其余 24 个原始协议（TCP/UDP、Modbus、OPC UA、Kafka 等）必须通过<a href="/docs/agent">本地 Agent</a> 代连。</div>
<h2>快速教程</h2>
<ol>
<li>打开<a href="/protocols">协议实验台</a>，在左侧选择协议（如 SOAP、TCP、Modbus TCP）。</li>
<li>填写 URL、主机 / 端口或其它字段；载荷支持 Text / JSON / XML / Hex / Base64 / 文件，单条上限 16 MiB。</li>
<li>浏览器直连的协议直接点击<strong>发送</strong>；需要会话的协议按<strong>连接 → 发送 → 关闭</strong>操作。</li>
<li>需要本地 Agent 的协议：先在<a href="/docs/agent">本地 Agent 文档</a>下载一键启动包并连接，再回到这里点击连接。</li>
<li>底部日志区显示收发内容与错误，最多保留最近 2000 条。</li>
</ol>
<h2>协议分类</h2>
<table>
<tr><th>分组</th><th>协议</th><th>连接方式</th></tr>
<tr><td>HTTP</td><td>SOAP、JSON-RPC、XML-RPC、OData、HTTP Binary、HTTP/2、HTTP/3</td><td>浏览器直连（复用站点请求管道，受 CORS 限制）</td></tr>
<tr><td>浏览器实时</td><td>HLS、WebRTC DataChannel、STOMP (WS)、XMPP (WS)、SIP (WS)</td><td>浏览器直连（STOMP/XMPP/SIP 可选 Agent 桥接）</td></tr>
<tr><td>原始传输</td><td>TCP、UDP、Raw Socket、Unix Socket、RTSP、RTMP、RTP、RTCP、ISO 8583</td><td>本地 Agent</td></tr>
<tr><td>RPC 与消息</td><td>gRPC、Dubbo、Thrift、Hessian、AMQP、Kafka、STOMP (TCP)</td><td>本地 Agent</td></tr>
<tr><td>物联网 / 工业</td><td>CoAP、LwM2M、OPC UA、Modbus TCP、DNP3、IEC 60870-5-104、BACnet/IP</td><td>本地 Agent</td></tr>
<tr><td>Agent</td><td>Webhooks、A2A、MCP</td><td>Webhooks / MCP stdio 用 Agent；A2A 与 MCP remote 默认浏览器直连</td></tr>
</table>
<h2>各协议说明与限制</h2>
<h3>HTTP 家族（浏览器直连）</h3>
<p>SOAP、JSON-RPC、XML-RPC、OData、HTTP Binary、HTTP/2、HTTP/3 复用站点的请求管道（可配合代理 / 扩展设置），受目标站 CORS 限制。HTTP/2 与 HTTP/3 由浏览器在 HTTPS 下自动协商，无法强制版本或使用 h2c；二进制响应仅在直连路径字节精确。被 CORS 拦截且已连接本地 Agent 时，可点击“Retry via Agent”改由本机发起。</p>
<h3>浏览器实时</h3>
<p>HLS 在页面内播放并记录清单 / 分片；WebRTC DataChannel 支持环回与手动 SDP，不含 TURN 与音视频编解码；STOMP / XMPP / SIP over WebSocket 默认直连，若目标站 CORS / Origin 限制可切换为 Agent 桥接。STOMP 事务、XMPP MUC、SIP 媒体 / INVITE 未实现。</p>
<h3>原始传输（本地 Agent）</h3>
<p>TCP、UDP、Raw Socket、Unix Socket、RTSP（OPTIONS / DESCRIBE / SETUP / PLAY / PAUSE / TEARDOWN + Digest 认证）、RTMP（命令 / 分片子集）、RTP / RTCP（头部与报告解析）、ISO 8583（1987 固定字段 2/3/4/7/11/12/13/32/37/39/41/42/49/55）。Unix Socket 仅支持路径（不支持 Windows 命名管道）。</p>
<h3>RPC 与消息（本地 Agent）</h3>
<p>gRPC 支持一元与服务器流（无反射）；Dubbo 为 2.x Hessian2 一元调用；Thrift 使用内置的极简 IDL 解析与 TBinaryProtocol；Hessian 使用 Agent 侧 Hessian2 约定；AMQP / Kafka 需要可达的 Broker（Kafka 不自动重连）；STOMP-TCP 实现帧子集。</p>
<h3>物联网 / 工业（本地 Agent）</h3>
<p>CoAP 仅支持 <code>coap://</code>（无 DTLS）并支持 Observe；LwM2M 覆盖 register / read / write / observe（文本载荷）；OPC UA 使用 SecurityPolicy None，可选用户名 / 密码；Modbus 校验 unit / 地址 / 数量并支持轮询；DNP3 覆盖完整度 / 等级读取与 CROB 操作；IEC 104 覆盖 STARTDT、总召唤与单点读取；BACnet/IP 覆盖 Who-Is、ReadProperty 与数值 WriteProperty。真实硬件行为不在自动化测试范围内。</p>
<h3>Agent 组</h3>
<p>Webhooks 通过本地 Agent 分配随机 <code>/hook/&lt;secret&gt;</code> 地址并返回自定义响应；A2A 支持 Agent Card 发现与 <code>message/send</code>；MCP 支持远程 Streamable HTTP / SSE 与 Agent 配置的 stdio 服务器。A2A 与 MCP remote 默认直接从浏览器请求（可勾选 via Agent），MCP stdio 与 Webhooks 需要本地 Agent。</p>
<h2>安全提示</h2>
<p>工业与原始协议通常没有认证，请只在隔离 / 可信的网络上使用。本地 Agent 只监听 127.0.0.1 并校验 Token 与 Origin。每个协议最多保留 2000 条日志，单条消息上限 16 MiB。</p>
<p>相关文档：<a href="/docs/agent">本地 Agent 文档与下载</a> · <a href="/guide">使用指南</a> · <a href="/protocols">打开协议实验台</a></p>
`

const en = `
<h1>Protocol Lab docs</h1>
<p>The Protocol Lab at <a href="/protocols">/protocols</a> is a unified workbench for 38 non-standard and extended protocols, grouped into HTTP, Browser Realtime, Raw &amp; Streaming, RPC &amp; Messaging, IoT / Industrial and Agent.</p>
<div class="docs-note"><strong>Browser-direct vs local Agent:</strong> the browser sandbox cannot open raw TCP/UDP sockets. 14 protocols — the HTTP family, WebSocket-based entries, HLS, WebRTC and browser HTTP clients — connect directly from the browser by address. The other 24 raw protocols (TCP/UDP, Modbus, OPC UA, Kafka, ...) need the <a href="/docs/agent">local Agent</a> on your machine.</div>
<h2>Quick tutorial</h2>
<ol>
<li>Open the <a href="/protocols">Protocol Lab</a> and pick a protocol on the left (e.g. SOAP, TCP, Modbus TCP).</li>
<li>Fill in the URL, host/port or other fields; payloads support Text / JSON / XML / Hex / Base64 / file, capped at 16 MiB per message.</li>
<li>Browser-direct protocols send immediately with <strong>Send</strong>; session protocols use <strong>Connect → Send → Close</strong>.</li>
<li>For protocols that need the Agent, download and start it from the <a href="/docs/agent">local Agent docs</a>, connect, then come back and connect the session.</li>
<li>The log panel shows traffic and errors, keeping the latest 2000 entries.</li>
</ol>
<h2>Protocol groups</h2>
<table>
<tr><th>Group</th><th>Protocols</th><th>Transport</th></tr>
<tr><td>HTTP</td><td>SOAP, JSON-RPC, XML-RPC, OData, HTTP Binary, HTTP/2, HTTP/3</td><td>Browser-direct (shared request pipeline, CORS applies)</td></tr>
<tr><td>Browser Realtime</td><td>HLS, WebRTC DataChannel, STOMP (WS), XMPP (WS), SIP (WS)</td><td>Browser-direct (STOMP/XMPP/SIP can use the Agent bridge)</td></tr>
<tr><td>Raw &amp; Streaming</td><td>TCP, UDP, Raw Socket, Unix Socket, RTSP, RTMP, RTP, RTCP, ISO 8583</td><td>Local Agent</td></tr>
<tr><td>RPC &amp; Messaging</td><td>gRPC, Dubbo, Thrift, Hessian, AMQP, Kafka, STOMP (TCP)</td><td>Local Agent</td></tr>
<tr><td>IoT / Industrial</td><td>CoAP, LwM2M, OPC UA, Modbus TCP, DNP3, IEC 60870-5-104, BACnet/IP</td><td>Local Agent</td></tr>
<tr><td>Agent</td><td>Webhooks, A2A, MCP</td><td>Webhooks / MCP stdio use the Agent; A2A and remote MCP default to browser HTTP</td></tr>
</table>
<h2>Protocol notes and limits</h2>
<h3>HTTP family (browser-direct)</h3>
<p>SOAP, JSON-RPC, XML-RPC, OData, HTTP Binary, HTTP/2 and HTTP/3 reuse the site's request pipeline (proxy/extension settings apply) and are subject to the target's CORS policy. HTTP/2 and HTTP/3 are negotiated automatically by the browser over HTTPS; forcing a version or h2c is not possible, and binary responses are byte-exact only on the direct path. When CORS blocks a request and the local Agent is connected, click "Retry via Agent".</p>
<h3>Browser Realtime</h3>
<p>HLS plays in the page and logs manifests/fragments; WebRTC DataChannel supports loopback and manual SDP without TURN or media codecs; STOMP / XMPP / SIP over WebSocket connect directly by default and can switch to the Agent bridge when CORS/Origin blocks the target. STOMP transactions, XMPP MUC and SIP media/INVITE are not implemented.</p>
<h3>Raw &amp; Streaming (local Agent)</h3>
<p>TCP, UDP, Raw Socket, Unix Socket, RTSP (OPTIONS/DESCRIBE/SETUP/PLAY/PAUSE/TEARDOWN with Digest auth), RTMP (command/chunk subset), RTP/RTCP (headers and reports) and ISO 8583 (1987 field subset 2/3/4/7/11/12/13/32/37/39/41/42/49/55). Unix sockets are path-based only (no Windows named pipes).</p>
<h3>RPC &amp; Messaging (local Agent)</h3>
<p>gRPC supports unary and server streaming (no reflection); Dubbo is 2.x Hessian2 unary; Thrift uses a minimal built-in IDL parser and TBinaryProtocol; Hessian uses the Agent-side Hessian2 convention; AMQP/Kafka need a reachable broker (Kafka does not auto-reconnect); STOMP-TCP implements the frame subset.</p>
<h3>IoT / Industrial (local Agent)</h3>
<p>CoAP is <code>coap://</code> only (no DTLS) and supports Observe; LwM2M covers register/read/write/observe with text payloads; OPC UA uses SecurityPolicy None with optional username/password; Modbus validates unit/address/quantity and supports guarded polling; DNP3 covers integrity/class reads and a CROB operate; IEC 104 covers STARTDT, interrogation and single-point reads; BACnet/IP covers Who-Is, ReadProperty and numeric WriteProperty. Real-hardware behaviour is not part of automated tests.</p>
<h3>Agent group</h3>
<p>Webhooks allocate a random <code>/hook/&lt;secret&gt;</code> URL through the local Agent and reply with the configured response; A2A does Agent Card discovery and <code>message/send</code>; MCP supports remote Streamable HTTP / SSE and Agent-configured stdio servers. A2A and remote MCP run directly from the browser by default (optional "via Agent"); MCP stdio and Webhooks need the local Agent.</p>
<h2>Safety notes</h2>
<p>Industrial and raw protocols usually have no authentication — use them only on isolated or trusted networks. The local Agent binds 127.0.0.1 only and validates the Token and Origin. Each protocol keeps at most 2000 log entries and caps a single message at 16 MiB.</p>
<p>Related docs: <a href="/docs/agent">Local Agent docs &amp; download</a> · <a href="/guide">Guide</a> · <a href="/protocols">Open Protocol Lab</a></p>
`

export default {
  computed: {
    html() {
      return this.$i18n.locale === "cn" ? zh : en
    },
  },
}
</script>
