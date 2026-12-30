<div align="center">
  <a href="https://tools.erik.xyz"><img src="static/logo.png" alt="All-FC logo" height="160"></a>
  <br>
  <br>
  <p>
    <b>A free, fast and beautiful API request builder</b>
  </p>
  <p>
     <i>Web alternative to Postman - Helps you create requests faster, saving precious time on development.</i>
  </p>
  <p>

  [![Website](https://img.shields.io/website?url=https%3A%2F%2Ftools.erik.xyz&label=website)](https://tools.erik.xyz) [![GitHub release](https://img.shields.io/github/release/erikwang2013/tools/all?logo=GitHub)](https://github.com/erikwang2013/tools/releases/latest) [![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

  </p>
  <p>
    <sub>Maintained at <a href="https://github.com/erikwang2013/tools">erikwang2013/tools</a></sub>
  </p>
</div>

---

**Language:** **English** | [简体中文](README.zh-CN.md)

---

**Docs: _[Guide](https://tools.erik.xyz/guide), [Protocol Lab docs](https://tools.erik.xyz/docs/protocol-lab), [Local Agent docs & download](https://tools.erik.xyz/docs/agent), [About](https://tools.erik.xyz/about)_**

<div align="center">
  <br>
  <img src="static/images/screenshot1.png" alt="Screenshot1" width="100%">
  <br>
</div>

### Features ✨

❤️ **Lightweight**: Crafted with minimalistic UI design - simple design is the best design.

⚡️ **Fast**: Send requests and get/copy responses in real-time - fast software is the best software.

**Methods:**
 - `GET` - Retrieve information about the REST API resource
 - `HEAD` - Retrieve response headers identical to those of a GET request, but without the response body.
 - `POST` - Create a REST API resource
 - `PUT` - Update a REST API resource
 - `DELETE` - Delete a REST API resource or related component
 - `CONNECT` - Establishes a tunnel to the server identified by the target resource
 - `OPTIONS` - Describe the communication options for the target resource
 - `TRACE` - Performs a message loop-back test along the path to the target resource
 - `PATCH` - Apply partial modifications to a REST API resource
 - `<custom>` - Some APIs use custom request methods such as `LIST`. Type in your custom methods.

🌈 **Make it yours**: Customizable combinations for background, foreground and accent colors: because customization is freedom. [Customize now ✨](https://tools.erik.xyz/settings).

**Customizations:**
 - Choose theme: Kinda Dark (default), Clearly White, Just Black and System theme
 - Choose accent color: Green (default), Yellow, Pink, Red, Purple, Orange, Cyan and Blue
 - Toggle multi-colored headings

_Customized themes are stored in local storage_

🔥 **PWA**: Install as a [PWA](https://developers.google.com/web/progressive-web-apps) on your device.

**Features:**
 - Static asset caching with [Service Workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)
 - Add to Home Screen
 - Desktop PWA

🚀 **Request**: Retrieve response from endpoint instantly.

 - Choose `method`
 - Enter `URL` and `Path`
 - Send

**Features:**
 - Copy/share public "Share URL"
 - Generate request code for `JavaScript XHR`, `Fetch` and `cURL`
 - Copy generated request code to clipboard
 - Import `cURL`
 - Label requests

🔌 **WebSocket**: Establish full-duplex communication channels over a single TCP connection.

 - Send and receive data
 - Basic and Bearer Token authentication

📡 **Server Sent Events**: Receive a stream of updates from a server over a HTTP connection without resorting to polling.

🌩 **Socket.IO**: Send and Receive data with socketio server. SocketIO is popular websocket solution.

🦟 **MQTT**: Subscribe and Publish to topics of a MQTT Broker.

🔮 **GraphQL**: GraphQL is a query language for APIs and a runtime for fulfilling those queries with your existing data.

 - Set endpoint and get schemas
 - Multi-column docs
 - Set custom request headers
 - Query schema
 - Get query response

🔐 **Authentication**: Allows to identify the end user.

**Types:**
 - None
 - Basic
 - Bearer Token
 - OAuth 2.0
 - OIDC Access Token/PKCE (Proof Key for Code Exchange)

📢 **Headers**: Describes the format the body of your request is being sent as.

 - Add or remove Header list

📫 **Parameters**: Use request parameters to set varying parts in simulated requests.

📃 **Request Body**: Used to send and receive data via the REST API.

**Options:**
 - Set `Content Type`
 - Add or remove Parameter list
 - Toggle between key-value and RAW input Parameter list

👋 **Responses**: Contains the status line, headers and the message/response body.

 - Copy response to clipboard
 - Download response to as a file
 - View preview of HTML responses

⏰ **History**: Request entries are stored in local storage to reuse with a single click.

**Fields:**
 - Star
 - Label
 - Method
 - Status code
 - URL
 - Path
 - Timestamp
 - Duration
 - Pre-request script

_History entries can be sorted by any fields_

_Histories can be deleted one-by-one or all together_

📁 **Collections**: Keep your API requests organized with collections and folders. Reuse them with a single click.

**Options:**
 - Create infinite collections, folders and requests
 - Edit, delete, move, export, import and replace

_Collections are stored in local storage_

🌐 **Proxy**: Enable Proxy Mode from Settings to access blocked APIs.

**Features:**
 - Hide your IP address
 - Fixes [CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS) (Cross Origin Resource Sharing) issues
 - Access APIs served in non-HTTPS (`http://`)
 - Use custom Proxy URL

_This fork does not host a public proxy; configure your own Proxy URL in Settings._

📜 **Pre-Request Scripts β**: Snippets of code associated with a request that are executed before the request is sent.

**Use-cases:**
 - Include timestamp in the request headers
 - Send a random alphanumeric string in the URL parameters

_Requests with Pre-Request Scripts are indicated in History entries_

📄 **API Documentation**: Create and share dynamic API documentation easily, quickly.

**Usage:**
 1. Add your requests to Collections and Folders
 2. Export Collections and easily share your APIs with the rest of your team
 3. Import Collections and Generate Documentation on-the-go

⌨️ **Keyboard Shortcuts**: Optimized for efficiency.

**Shortcuts:**
 - Send Request <kbd>Ctrl</kbd> + <kbd>G</kbd>
 - Save to Collections <kbd>Ctrl</kbd> + <kbd>S</kbd>
 - Copy Request Link <kbd>Ctrl</kbd> + <kbd>K</kbd>
 - Reset Request <kbd>Ctrl</kbd> + <kbd>L</kbd>

🌎 **i18n β**: Switch between **简体中文** and **English** instantly.

 1. Scroll down to the footer
 2. Click the "Choose Language" icon button
 3. Pick a language from the menu; the UI, title and `<html lang>` update immediately and the choice is saved in local storage

_Translations live in `lang/zh-CN.json` and `lang/en-US.json`; missing keys fall back to English._

_**Translations are welcome via pull request to this repository.**_

📦 **Add-ons (original Postwoman project)**: These add-ons come from the original Postwoman project and are not maintained by this fork.

 - **[Proxy β](https://github.com/postwoman-io/postwoman-proxy)** - A simple proxy server created for Postwoman
 - **[CLI β](https://github.com/postwoman-io/postwoman-cli)** - A CLI solution for Postwoman
 - **Browser Extensions** - Browser extensions that simplifies access to Postwoman

   [![Firefox](https://raw.github.com/alrra/browser-logos/master/src/firefox/firefox_16x16.png) **Firefox**](https://addons.mozilla.org/en-US/firefox/addon/postwoman) &nbsp;|&nbsp; [![Chrome](https://raw.github.com/alrra/browser-logos/master/src/chrome/chrome_16x16.png) **Chrome**](https://chrome.google.com/webstore/detail/postwoman-extension-for-c/amknoiejhlmhancpahfcfcfhllgkpbld) ([GitHub](https://github.com/AndrewBastin/postwoman-extension))

   >**Extensions fixes `CORS` issues.**

_Add-ons are developed and maintained under **[Official Postwoman Organization](https://github.com/postwoman-io)**._

✅ **Post-Request Tests β**: Write tests associated with a request that are executed after the request response.

**Use-cases:**
 - Check the status code as an integer
 - Filter response headers
 - Parse the response data

🌱 **Environments** : Environment variables allow you to store and reuse values in your requests and scripts.

**Use-cases:**
 - By storing a value in a variable, you can reference it throughout your request section
 - If you need to update the value, you only have to change it in one place
 - Using variables increases your ability to work efficiently and minimizes the likelihood of error

**To find out more, see the [使用指南](https://tools.erik.xyz/guide).**

## Demo 🚀 [![Website](https://img.shields.io/website?url=https%3A%2F%2Ftools.erik.xyz&label=website)](https://tools.erik.xyz)

[tools.erik.xyz](https://tools.erik.xyz)

## Usage 💡

1. Specify your request `method`
2. Type in your API `URL` and `path`
3. Send request
4. Get response

You're done!

## Documentation 📚

All guides and reference pages live inside the app — no external docs site needed:

- [Guide](https://tools.erik.xyz/guide) — quick start, realtime debugging, Protocol Lab tutorial, local Agent, collections and shortcuts
- [Protocol Lab docs](https://tools.erik.xyz/docs/protocol-lab) — protocol groups, browser-direct vs Agent, field notes and subset limits
- [Local Agent docs & download](https://tools.erik.xyz/docs/agent) — one-click start scripts for Windows, macOS, Linux and HarmonyOS
- [About](https://tools.erik.xyz/about) — project overview, references and open source acknowledgements

## Protocol Lab 🧪

The Protocol Lab at `/protocols` is a generic workbench for non-HTTP protocols. It ships the full catalogue: HTTP family (SOAP, JSON-RPC, XML-RPC, OData, HTTP binary, HTTP/2, HTTP/3), browser realtime (HLS, WebRTC, STOMP/XMPP/SIP), raw transports (TCP, UDP, raw socket, Unix sockets, RTSP, RTMP, RTP/RTCP, ISO 8583), RPC and messaging (gRPC, Dubbo, Thrift, Hessian, AMQP, Kafka, STOMP-TCP), and IoT/industrial (CoAP, LwM2M, OPC UA, Modbus, DNP3, IEC 104, BACnet/IP).

14 entries connect directly from the browser: the HTTP family (including HTTP/2 and HTTP/3, negotiated automatically by the browser over HTTPS; CORS applies), HLS, WebRTC, STOMP/XMPP/SIP over WebSocket, and remote MCP/A2A. The other 24 raw protocols (TCP/UDP, raw sockets, RTSP/RTMP/RTP/RTCP, ISO 8583, gRPC, Dubbo, Thrift, Hessian, AMQP, Kafka, STOMP-TCP, CoAP, LwM2M, OPC UA, Modbus, DNP3, IEC 104, BACnet/IP, Webhooks, MCP stdio) run through the Local Agent below because browsers cannot open raw TCP/UDP sockets. The full tutorial, field reference and limits are in the in-app [Protocol Lab docs](https://tools.erik.xyz/docs/protocol-lab) (mirrored in [docs/protocol-lab.md](docs/protocol-lab.md)). The Agent's local CPU processing budget is p99 < 10 ms (`npm run bench:agent`); wall time is reported separately and excludes external network/broker/device time.

## Local Agent 🤖

A small WebSocket agent that gives the Protocol Lab raw TCP/UDP sockets. It listens on loopback only and authenticates each connection with a token.

### Download & one-click start (Windows / macOS / Linux / HarmonyOS)

1. Download [`all-fc-agent.zip`](https://tools.erik.xyz/downloads/all-fc-agent.zip) — the site build generates it into `static/downloads/` (run `npm run build:agent-package` yourself if needed).
2. Unzip it and run the script for your system: `start-windows.bat` (double-click), `start-macos.command` (double-click, or `bash start-macos.command`), `start-linux.sh` (`bash start-linux.sh`), or `start-harmony.sh` (`sh start-harmony.sh` in a terminal that provides Node.js 18+ on HarmonyOS).
3. The first run installs dependencies automatically (`npm ci --omit=dev`); Node.js 18+ is required.
4. Paste the printed token into **Settings → Local Agent** and click **Connect**.

Step-by-step instructions, security notes and troubleshooting: [Local Agent docs](https://tools.erik.xyz/docs/agent).

**Use Node 18** for both the app and the agent: Nuxt 2.12's `esm` loader crashes on Node 20+ (`package.json` declares `>=18`). The repo's `.nvmrc` pins 18, so `nvm use 18` covers everything.

```bash
npm --prefix agent install   # the agent has its own dependencies (ws)
npm run agent                # ws://127.0.0.1:3567/agent
```

Startup prints the URL, a random token and the allowed origins:

```
All-FC Agent listening on ws://127.0.0.1:3567/agent
Token: <random hex>
Allowed origins: https://tools.erik.xyz, http://localhost:3000, http://127.0.0.1:3000
```

Open **Settings → Local Agent**, keep the default URL, paste the printed token and click **Connect**. The token is regenerated on every start unless you pass `--token`, so paste the new one after each restart. Options (`--port`, `--origin`, `--token`, `--config`) are documented in [agent/README.md](agent/README.md).

**Browser permission.** When the app is served from a non-loopback origin (for example the deployed HTTPS site), Chrome and Edge gate the loopback connection with a **Local Network Access** permission. Choose Allow; if it was dismissed, re-enable it in site settings (Chrome 145+ files it under **Apps on device → Local Network**) and reload. A page served from `localhost`/`127.0.0.1` is itself loopback and is normally exempt from the prompt. Firefox is best-effort and version-dependent; Safari is not a supported target for the agent protocols.

**Security boundary.**

- The agent's control plane (HTTP/WebSocket) binds `127.0.0.1` only; `--host` refuses anything else. A UDP session's data socket binds `127.0.0.1` for loopback targets and the wildcard address (`0.0.0.0`) for LAN targets, which is required to receive their replies.
- Every WebSocket upgrade must come from an exact-match Origin in the allowlist (`https://tools.erik.xyz`, `http://localhost:3000`, `http://127.0.0.1:3000`; add more with `--origin`). After the upgrade, the first frame must carry the printed token, or the agent replies `auth:fail` and closes with code 4001.
- The page never sends file paths or commands to the agent.
- MCP stdio servers are read from `agent/config.json` (or `--config`; copy `agent/config.example.json`). The page can only select them by name — commands, args and environment stay in that file. Remote MCP and A2A run from the browser.

## Built with 🔧

* [Chromium](https://github.com/chromium/chromium) - Thanks for being so fast!
* HTML - For the web framework
* CSS - For styling components
* JavaScript - For magic!
* [Vue](https://vuejs.org/) - To add to the JavaScript magic!
* [Nuxt](https://nuxtjs.org/) - To add to the Vue magic!

## Developing 👷

#### Use a browser based development environment:

[![Open in Gitpod](https://gitpod.io/button/open-in-gitpod.svg)](https://gitpod.io/#https://github.com/erikwang2013/tools)

#### Or, with local development environment:

Use **Node 18** (Nuxt 2.12's `esm` loader crashes on Node 20+; `engines` declares `>=18`). The checked-in `.npmrc` sets `--openssl-legacy-provider` for webpack 4 on Node 18.

1. [Clone this repo](https://help.github.com/en/articles/cloning-a-repository) with git.
2. Install dependencies by running `npm ci` within the directory that you cloned (probably `all-fc`).
3. Start the development server with `npm run dev`.
4. Open development site by going to [http://localhost:3000](http://localhost:3000) in your browser.

#### Or, with docker-compose:

1. [Clone this repo](https://help.github.com/en/articles/cloning-a-repository) with git.
2. Run `docker-compose up`
3. Open the static build at [http://localhost:3000](http://localhost:3000) in your browser.

## Docker 🐳

```bash
#build the static image
docker build -t all-fc:latest .

#run
docker run -p 3000:80 all-fc:latest
```

The image ships `nginx.conf` with HSTS, CSP, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` and `X-Frame-Options`. If you deploy `dist/` to an existing nginx host, merge the `add_header` directives from `nginx.conf` into that vhost.

## Releasing 🏷️

1. [Clone this repo](https://help.github.com/en/articles/cloning-a-repository) with git.
2. Install dependencies with `npm ci` (Node 18).
3. Build the static files with `npm run generate` (also builds `static/downloads/all-fc-agent.zip`).
4. Find the built project in `./dist`.

## Contributing 🍰

Please read [CONTRIBUTING](CONTRIBUTING.md) for details on our [CODE OF CONDUCT](CODE_OF_CONDUCT.md), and the process for submitting pull requests to us.

## Versioning 🔖 [![GitHub release](https://img.shields.io/github/release/erikwang2013/tools/all?logo=GitHub)](https://github.com/erikwang2013/tools/releases/latest)

This project uses the [Semantic Versioning specification](https://semver.org). For the versions available, see the [releases on this repository](https://github.com/erikwang2013/tools/releases).

## Change log 📝

See the [CHANGELOG](CHANGELOG.md) file for details.

## Authors 🔮

### Maintainer

* **[erikwang2013](https://github.com/erikwang2013)** - *All-FC maintainer*

All-FC is a fork of [Postwoman](https://github.com/liyasthomas/postwoman) by [Liyas Thomas](https://github.com/liyasthomas) and its [contributors](https://github.com/liyasthomas/postwoman/graphs/contributors). Credit for the original project belongs to them.

## Contributors

Contributions to this repository are welcome. [[Contribute](CONTRIBUTING.md)]

See the [contributors](https://github.com/erikwang2013/tools/graphs/contributors) of this repository on GitHub.

## License 📄

This project is licensed under the [MIT License](https://opensource.org/licenses/MIT) - see the [LICENSE](LICENSE) file for details.

## Acknowledgements 🙏

* Original Postwoman project by [Liyas Thomas](https://github.com/liyasthomas) and its [contributors](https://github.com/liyasthomas/postwoman/graphs/contributors)
* Hat tip to anyone whose code was used
* Inspirations:
  * [Dribbble](https://dribbble.com)

## Badges

<table>
<tr>
<th>Preview</th>
<th>Markdown code</th>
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
