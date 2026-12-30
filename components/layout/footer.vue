<template>
  <footer class="footer">
    <div class="flex-wrap">
      <span v-if="version.name" class="mono">
        <a
          class="footer-link"
          :href="'https://github.com/erikwang2013/tools/releases/tag/' + version.name"
          target="_blank"
          rel="noopener"
          v-tooltip="'GitHub'"
        >
          {{ version.name }}
        </a>
        <!-- <span v-if="version.hash">
          -
          <a
            :href="'https://github.com/erikwang2013/tools/commit/' + version.hash"
            target="_blank"
            rel="noopener"
          >{{version.hash}}</a>
        </span> -->
        <!-- <span v-if="version.variant">({{version.variant}})</span> -->
      </span>
      <span>
        <a
          class="footer-link"
          href="https://github.com/erikwang2013/tools"
          target="_blank"
          rel="noopener"
          v-tooltip="'GitHub'"
        >
          <pw-icon name="github" />
          GitHub
        </a>
        <v-popover>
          <button class="icon" :aria-label="$t('choose_language')" v-tooltip="$t('choose_language')">
            <pw-icon name="translate" />
          </button>
          <template slot="popover">
            <div v-for="locale in availableLocales" :key="locale.code">
              <button class="icon" v-close-popover @click="setLocale(locale.code)">
                {{ locale.name }}
              </button>
            </div>
          </template>
        </v-popover>
      </span>
    </div>
    <div class="footer-donations">
      <button
        v-for="qr in donateQrs"
        :key="qr.key"
        class="donate-card"
        type="button"
        v-tooltip="$t('footer_donate_zoom')"
        @click="openDonate(qr, $event)"
      >
        <img
          :src="qr.src"
          :alt="qr.label + ' ' + $t('footer_donate')"
          width="64"
          height="64"
          loading="lazy"
        />
        <span>{{ qr.label }} {{ $t("footer_donate") }}</span>
      </button>
    </div>
    <div class="footer-legal">
      <span>{{ $t("footer_icp") }}</span>
      <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener">
        粤ICP备2020136226号-3
      </a>
    </div>
    <div class="footer-info" id="busuanzi">
      <span id="busuanzi_container_site_pv">
        {{ $t("footer_pv_prefix") }} <b id="busuanzi_value_site_pv">0</b>
        {{ $t("footer_pv_suffix") }}
      </span>
      <span class="dot">·</span>
      <span id="busuanzi_container_site_uv">
        {{ $t("footer_uv_prefix") }} <b id="busuanzi_value_site_uv">0</b>
        {{ $t("footer_uv_suffix") }}
      </span>
    </div>

    <modal v-if="donatePreview" @close="closeDonate">
      <div slot="header">
        <ul>
          <li>
            <div class="flex-wrap">
              <h3 class="title">{{ donatePreview.label }} {{ $t("footer_donate") }}</h3>
              <button
                ref="donateClose"
                class="icon"
                :aria-label="$t('close')"
                @click="closeDonate"
              >
                <pw-icon name="close" />
              </button>
            </div>
          </li>
        </ul>
      </div>
      <div slot="body">
        <img
          class="donate-qr-large"
          :src="donatePreview.src"
          :alt="donatePreview.label + ' ' + $t('footer_donate')"
        />
        <p class="info">{{ $t("footer_donate_hint", { app: donatePreview.label }) }}</p>
      </div>
      <div slot="footer"></div>
    </modal>
  </footer>
</template>

<style scoped lang="scss">
.footer {
  flex-flow: column nowrap;
}

.footer-link {
  margin: 8px 16px;
  color: var(--fg-light-color);

  &:hover {
    color: var(--fg-color);
  }
}

.footer-donations {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  padding: 0 8px 4px;
}

.donate-card {
  height: auto;
  margin: 0;
  padding: 6px;
  flex-flow: column nowrap;
  gap: 4px;
  border-radius: 10px;
  background-color: var(--bg-dark-color);
  color: var(--fg-light-color);
  font-size: 12px;
  cursor: zoom-in;

  &:hover,
  &:focus {
    color: var(--fg-color);
  }

  img {
    display: block;
    width: 64px;
    height: 64px;
    border-radius: 8px;
    object-fit: cover;
  }

  span {
    margin-left: 0;
  }
}

.footer-legal {
  display: flex;
  justify-content: center;
  gap: 4px;
  padding: 0 8px;
  color: var(--fg-light-color);
  font-size: 11.5px;

  a {
    color: var(--fg-light-color);
  }

  a:hover {
    color: var(--fg-color);
  }
}

.footer-info {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  padding: 0 8px 12px;
  color: var(--fg-light-color);
  font-size: 12px;

  b {
    color: var(--fg-color);
    font-weight: 500;
  }
}

.dot {
  margin: 0 6px;
}

.donate-qr-large {
  display: block;
  width: 80vw;
  max-width: 320px;
  height: auto;
  margin: 0 auto 12px;
  border-radius: 12px;
  background-color: #fff;
}
</style>

<script>
import * as version from "../../.postwoman/version.json"

export default {
  components: {
    modal: () => import("../ui/modal"),
  },

  data() {
    return {
      version: {},
      donatePreview: null,
      donateReturnFocus: null,
    }
  },

  beforeMount() {
    // Set version data
    this.version = version.default
  },

  mounted() {
    this.loadBusuanzi()
  },

  beforeDestroy() {
    document.removeEventListener("keydown", this.onDonateKeydown)
  },

  computed: {
    donateQrs() {
      return [
        { key: "wechat", label: this.$t("footer_donate_wechat"), src: "/images/wechat-pay.jpg" },
        { key: "alipay", label: this.$t("footer_donate_alipay"), src: "/images/alipay-pay.jpg" },
      ]
    },
    availableLocales() {
      return this.$i18n.locales.filter(i => i.code !== this.$i18n.locale)
    },
  },

  methods: {
    setLocale(code) {
      this.$i18n.setLocale(code)
    },

    loadBusuanzi() {
      if (document.getElementById("busuanzi-script")) return
      const script = document.createElement("script")
      script.id = "busuanzi-script"
      script.async = true
      script.src = "//busuanzi.ibruce.info/busuanzi/2.3/busuanzi.pure.mini.js"
      document.body.appendChild(script)
    },

    openDonate(qr, event) {
      this.donateReturnFocus = event.currentTarget
      this.donatePreview = qr
      document.addEventListener("keydown", this.onDonateKeydown)
      this.$nextTick(() => this.$refs.donateClose && this.$refs.donateClose.focus())
    },

    closeDonate() {
      this.donatePreview = null
      document.removeEventListener("keydown", this.onDonateKeydown)
      if (this.donateReturnFocus) {
        this.donateReturnFocus.focus()
        this.donateReturnFocus = null
      }
    },

    onDonateKeydown(e) {
      if (e.key === "Escape") this.closeDonate()
    },
  },
}
</script>
