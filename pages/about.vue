<template>
  <div class="page about-page">
    <section class="about-hero">
      <span class="eyebrow">{{ $t("about") }}</span>
      <h1>{{ $t("about_title") }}</h1>
      <p>{{ $t("about_intro") }}</p>
    </section>

    <section class="about-card">
      <h2><pw-icon name="heart" />{{ $t("about_ack_title") }}</h2>
      <p class="about-lead">{{ $t("about_ack_intro") }}</p>
      <ul class="about-list">
        <li v-for="item in acknowledgements" :key="item.name">
          <a :href="item.url" target="_blank" rel="noopener">{{ item.name }}</a>
          <span class="about-role">{{ item.role }}</span>
        </li>
      </ul>
      <p class="about-note">{{ $t("about_license_note") }}</p>
    </section>
  </div>
</template>

<style scoped lang="scss">
.about-page {
  max-width: 980px;
}

.about-hero {
  padding: 8px 0 20px;

  .eyebrow {
    color: var(--ac-color);
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  h1 {
    margin: 6px 0 10px;
    font-size: 28px;
    letter-spacing: -0.02em;
  }

  p {
    max-width: 640px;
    color: var(--fg-light-color);
    line-height: 1.6;
  }
}

.about-card {
  padding: 18px;
  border: 1px solid var(--brd-color);
  border-radius: var(--radius);
  background-color: var(--bg-light-color);

  h2 {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0 0 8px;
    font-size: 16px;
    font-weight: 600;
  }
}

.about-lead {
  margin: 0 0 12px;
  color: var(--fg-light-color);
  font-size: 13px;
  line-height: 1.6;
}

.about-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px 18px;
  margin: 0;
  padding: 0;
  list-style: none;

  li {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 6px;
    padding: 6px 0;
    border-bottom: 1px solid var(--brd-color);
    font-size: 13px;
  }

  a {
    color: var(--ac-color);
    font-weight: 500;
  }
}

.about-role {
  color: var(--fg-light-color);
  font-size: 12px;
}

.about-note {
  margin: 14px 0 0;
  color: var(--fg-light-color);
  font-size: 12.5px;
}

@media (max-width: 768px) {
  .about-list {
    grid-template-columns: 1fr;
  }
}
</style>

<script>
export default {
  data() {
    return {
      acknowledgements: [
        {
          name: "Postwoman (Liyas Thomas)",
          url: "https://github.com/liyasthomas/postwoman",
          role: "Original project",
        },
        {
          name: "Hoppscotch",
          url: "https://github.com/hoppscotch/hoppscotch",
          role: "Open source API development ecosystem",
        },
        {
          name: "Postwoman browser extension",
          url: "https://github.com/AndrewBastin/postwoman-extension",
          role: "Legacy extension support",
        },
        {
          name: "Nuxt.js",
          url: "https://github.com/nuxt/nuxt",
          role: "Vue framework",
        },
        {
          name: "Vue.js",
          url: "https://github.com/vuejs/core",
          role: "UI framework",
        },
        {
          name: "Vuex",
          url: "https://github.com/vuejs/vuex",
          role: "State management",
        },
        {
          name: "vue-i18n",
          url: "https://github.com/kazupon/vue-i18n",
          role: "Internationalization",
        },
        {
          name: "Ace Editor",
          url: "https://github.com/ajaxorg/ace",
          role: "Code editor",
        },
        {
          name: "GraphQL.js",
          url: "https://github.com/graphql/graphql-js",
          role: "GraphQL tooling",
        },
        {
          name: "graphql-language-service-interface",
          url: "https://github.com/graphql/graphiql",
          role: "GraphQL autocomplete",
        },
        {
          name: "axios",
          url: "https://github.com/axios/axios",
          role: "HTTP client",
        },
        {
          name: "jshttp/cookie",
          url: "https://github.com/jshttp/cookie",
          role: "Cookie parsing",
        },
        {
          name: "yargs-parser",
          url: "https://github.com/yargs/yargs-parser",
          role: "cURL command parsing",
        },
        {
          name: "v-tooltip",
          url: "https://github.com/Akryum/v-tooltip",
          role: "Tooltips",
        },
        {
          name: "vue-virtual-scroll-list",
          url: "https://github.com/tangbc/vue-virtual-scroll-list",
          role: "Virtual lists",
        },
        {
          name: "vuex-persist",
          url: "https://github.com/championswimmer/vuex-persist",
          role: "State persistence",
        },
        {
          name: "ws",
          url: "https://github.com/websockets/ws",
          role: "Agent WebSocket server",
        },
        {
          name: "sip.js",
          url: "https://github.com/onsip/SIP.js",
          role: "SIP over WebSocket",
        },
        {
          name: "@stomp/stompjs",
          url: "https://github.com/stomp-js/stompjs",
          role: "STOMP over WebSocket",
        },
        {
          name: "@xmpp/client",
          url: "https://github.com/xmppjs/xmpp.js",
          role: "XMPP over WebSocket",
        },
        {
          name: "hls.js",
          url: "https://github.com/video-dev/hls.js",
          role: "HLS playback",
        },
        {
          name: "paho-mqtt",
          url: "https://github.com/eclipse-paho/paho.mqtt.javascript",
          role: "MQTT client",
        },
        {
          name: "socket.io-client",
          url: "https://github.com/socketio/socket.io-client",
          role: "Socket.IO client",
        },
        {
          name: "@grpc/grpc-js",
          url: "https://github.com/grpc/grpc-node",
          role: "gRPC",
        },
        {
          name: "kafkajs",
          url: "https://github.com/tulios/kafkajs",
          role: "Kafka",
        },
        {
          name: "amqplib",
          url: "https://github.com/amqp-node/amqplib",
          role: "AMQP",
        },
        {
          name: "node-opcua",
          url: "https://github.com/node-opcua/node-opcua",
          role: "OPC UA",
        },
        {
          name: "coap",
          url: "https://github.com/mcollina/node-coap",
          role: "CoAP",
        },
        {
          name: "modbus-serial",
          url: "https://github.com/yaacov/node-modbus-serial",
          role: "Modbus TCP",
        },
        {
          name: "@bacnet-js/client",
          url: "https://github.com/bacnet-js/client",
          role: "BACnet/IP",
        },
        {
          name: "thrift",
          url: "https://github.com/apache/thrift",
          role: "Apache Thrift",
        },
        {
          name: "hessian.js",
          url: "https://github.com/node-modules/hessian.js",
          role: "Hessian",
        },
        {
          name: "Workbox",
          url: "https://github.com/GoogleChrome/workbox",
          role: "Service worker caching",
        },
        {
          name: "Sass",
          url: "https://github.com/sass/dart-sass",
          role: "Stylesheets",
        },
        {
          name: "Cypress",
          url: "https://github.com/cypress-io/cypress",
          role: "End-to-end tests",
        },
        {
          name: "Prettier",
          url: "https://github.com/prettier/prettier",
          role: "Code formatting",
        },
        {
          name: "Busuanzi",
          url: "https://github.com/ibruce/busuanzi",
          role: "Visit counter",
        },
        {
          name: "Material Icons & Google Fonts",
          url: "https://fonts.google.com/icons",
          role: "Icon font (self-hosted)",
        },
      ],
    }
  },
}
</script>
