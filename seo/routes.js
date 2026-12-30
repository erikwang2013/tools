const SITE_URL = "https://tools.erik.xyz"

// Shared by the layout (client-side navigation) and the generate hook (SPA shells).
const ROUTES = {
  "/": {
    title: "API 请求调试与多协议工作台",
    description:
      "免费、随开即用的 API 调试工具：REST、GraphQL、WebSocket、SSE、Socket.IO、MQTT，以及 TCP/UDP、SOAP、gRPC、Kafka、Modbus、OPC UA 等 39 种协议。",
  },
  "/realtime": {
    title: "实时连接调试",
    description: "在线调试 WebSocket、SSE、Socket.IO 和 MQTT，实时查看连接状态、收发消息与日志。",
  },
  "/protocols": {
    title: "协议实验台",
    description:
      "38 个协议条目：HTTP 家族、TCP/UDP、RTSP/RTMP、gRPC、Kafka、Modbus、OPC UA 等；浏览器原生协议直连，原始协议通过本地 Agent。",
  },
  "/graphql": {
    title: "GraphQL 调试",
    description: "获取 GraphQL schema，编辑查询与变量，查看响应和字段文档。",
  },
  "/doc": {
    title: "集合文档生成",
    description: "导入 All-FC 集合，生成可分享的 API 文档。",
  },
  "/settings": {
    title: "设置",
    description: "配置主题、代理、浏览器扩展和本地 Agent。",
  },
  "/guide": {
    title: "使用指南",
    description: "All-FC 快速开始、实时连接、协议实验台、本地 Agent 和快捷键教程。",
  },
  "/about": {
    title: "关于",
    description: "关于 All-FC：项目介绍、参考项目与开源致谢。",
  },
  "/docs/protocol-lab": {
    title: "协议实验台文档",
    description: "协议实验台使用教程：协议分类、浏览器直连与本地 Agent 说明、字段与子集限制。",
  },
  "/docs/agent": {
    title: "本地 Agent 文档与下载",
    description: "本地 Agent 下载与一键启动（Windows / macOS / Linux / 鸿蒙）、连接设置、安全边界和常见问题。",
  },
}

// English metadata used for every non-default locale (other languages fall back to English).
const ROUTES_EN = {
  "/": {
    title: "API Request Builder & Multi-Protocol Workbench",
    description:
      "Free, local-first API debugging tool: REST, GraphQL, WebSocket, SSE, Socket.IO, MQTT, plus 39 protocol capabilities including TCP/UDP, SOAP, gRPC, Kafka, Modbus and OPC UA.",
  },
  "/realtime": {
    title: "Realtime Debugging",
    description:
      "Debug WebSocket, SSE, Socket.IO and MQTT connections online with live status, messages and logs.",
  },
  "/protocols": {
    title: "Protocol Lab",
    description:
      "38 protocol entries: HTTP family, TCP/UDP, RTSP/RTMP, gRPC, Kafka, Modbus, OPC UA and more; browser-native protocols connect directly, raw protocols run through the local Agent.",
  },
  "/graphql": {
    title: "GraphQL Debugging",
    description:
      "Fetch the GraphQL schema, edit queries and variables, and inspect responses and field docs.",
  },
  "/doc": {
    title: "Collection Docs",
    description: "Import an All-FC collection and generate shareable API documentation.",
  },
  "/settings": {
    title: "Settings",
    description: "Configure theme, proxy, browser extensions and the local Agent.",
  },
  "/guide": {
    title: "Guide",
    description:
      "All-FC quick start, realtime connections, Protocol Lab, local Agent and keyboard shortcuts.",
  },
  "/about": {
    title: "About",
    description: "About All-FC: project overview, references and open source acknowledgements.",
  },
  "/docs/protocol-lab": {
    title: "Protocol Lab docs",
    description:
      "Protocol Lab tutorial: protocol groups, browser-direct vs local Agent, fields and subset limits.",
  },
  "/docs/agent": {
    title: "Local Agent docs & download",
    description:
      "Download and one-click start the local Agent (Windows / macOS / Linux / HarmonyOS), connect it, security boundary and FAQ.",
  },
}

const GUIDE_HOWTO = {
  name: "快速开始",
  steps: ["选择请求方法，输入 URL。", "按需添加 Headers、参数、认证或请求体；集合和历史记录在右侧面板。", "点击发送（或 Ctrl/⌘ G），查看响应状态、头和耗时。"],
}

const GUIDE_HOWTO_EN = {
  name: "Quick start",
  steps: [
    "Choose the request method and enter a URL.",
    "Add headers, params, auth or a body as needed; collections and history live in the right-hand panels.",
    "Click Send (or Ctrl/⌘ G) and inspect the response status, headers and duration.",
  ],
}

const getRouteSeo = (path, locale) => {
  const table = locale && locale !== "cn" ? ROUTES_EN : ROUTES
  return table[path] || table["/"] || ROUTES["/"]
}

const getGuideHowto = locale => (locale && locale !== "cn" ? GUIDE_HOWTO_EN : GUIDE_HOWTO)

module.exports = {
  SITE_URL,
  ROUTES,
  ROUTES_EN,
  GUIDE_HOWTO,
  GUIDE_HOWTO_EN,
  getRouteSeo,
  getGuideHowto,
}
