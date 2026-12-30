<template>
  <pw-section class="green" icon="history" :label="$t('history')" ref="history">
    <ul>
      <div class="show-on-large-screen">
        <li id="filter-history">
          <input
            aria-label="Search"
            type="search"
            :placeholder="$t('search')"
            v-model="filterText"
          />
        </li>
        <button class="icon" type="button" :aria-label="$t('search')">
          <pw-icon name="search" />
        </button>
      </div>
    </ul>
    <virtual-list
      class="virtual-list"
      :class="{ filled: filteredHistory.length }"
      :size="185"
      :remain="Math.min(5, filteredHistory.length)"
    >
      <ul v-for="(entry, index) in filteredHistory" :key="index" class="entry">
        <div class="show-on-large-screen">
          <button
            class="icon"
            type="button"
            :class="{ stared: entry.star }"
            :aria-label="!entry.star ? $t('add_star') : $t('remove_star')"
            @click="toggleStar(entry)"
            v-tooltip="{
              content: !entry.star ? $t('add_star') : $t('remove_star'),
            }"
          >
            <pw-icon :name="entry.star ? 'star' : 'star-border'" />
          </button>
          <li>
            <input
              :aria-label="$t('label')"
              type="text"
              readonly
              :value="entry.label"
              :placeholder="$t('no_label')"
              class="bg-color"
            />
          </li>
          <!-- <li>
            <button
              class="icon"
              v-tooltip="{
                content: !entry.usesScripts
                  ? 'No pre-request script'
                  : 'Used pre-request script'
              }"
            >
              <i class="material-icons">
                {{ !entry.usesScripts ? "http" : "code" }}
              </i>
            </button>
          </li> -->
          <v-popover>
            <button
              class="tooltip-target icon"
              type="button"
              :aria-label="$t('options')"
              v-tooltip="$t('options')"
            >
              <pw-icon name="more" />
            </button>
            <template slot="popover">
              <div>
                <button
                  class="icon"
                  :id="'use-button#' + index"
                  @click="useHistory(entry)"
                  :aria-label="$t('edit')"
                  v-close-popover
                >
                  <pw-icon name="restore" />
                  <span>{{ $t("restore") }}</span>
                </button>
              </div>
              <div>
                <button
                  class="icon"
                  :id="'delete-button#' + index"
                  @click="deleteHistory(entry)"
                  :aria-label="$t('delete')"
                  v-close-popover
                >
                  <pw-icon name="delete" />
                  <span>{{ $t("delete") }}</span>
                </button>
              </div>
            </template>
          </v-popover>
        </div>
        <div class="show-on-large-screen">
          <li class="method-list-item">
            <input
              :aria-label="$t('method')"
              type="text"
              readonly
              :value="entry.method"
              :class="findEntryStatus(entry).className"
              :style="{ '--status-code': entry.status }"
            />
            <span
              class="entry-status-code"
              :class="findEntryStatus(entry).className"
              :style="{ '--status-code': entry.status }"
              >{{ entry.status }}</span
            >
          </li>
        </div>
        <div class="show-on-large-screen">
          <li>
            <input
              :aria-label="$t('url')"
              type="text"
              readonly
              :value="entry.url"
              :placeholder="$t('no_url')"
            />
          </li>
          <li>
            <input
              :aria-label="$t('path')"
              type="text"
              readonly
              :value="entry.path"
              :placeholder="$t('no_path')"
            />
          </li>
        </div>
        <transition name="fade">
          <div v-if="showMore" class="show-on-large-screen">
            <li>
              <input
                :aria-label="$t('time')"
                type="text"
                readonly
                :value="entry.time"
                v-tooltip="entry.date"
              />
            </li>
            <li>
              <input
                :aria-label="$t('duration')"
                type="text"
                readonly
                :value="entry.duration"
                :placeholder="$t('no_duration')"
              />
            </li>
            <li>
              <input
                :aria-label="$t('prerequest_script')"
                type="text"
                readonly
                :value="entry.preRequestScript"
                :placeholder="$t('no_prerequest_script')"
              />
            </li>
          </div>
        </transition>
      </ul>
    </virtual-list>
    <ul :class="{ hidden: filteredHistory.length != 0 || history.length === 0 }">
      <li>
        <label>{{ $t("nothing_found") }} "{{ filterText }}"</label>
      </li>
    </ul>
    <p v-if="history.length === 0" class="info">
      {{ $t("history_empty") }}
    </p>
    <div v-if="history.length !== 0">
      <div class="flex-wrap" v-if="!isClearingHistory">
        <button
          class="icon"
          id="clear-history-button"
          :disabled="history.length === 0"
          @click="enableHistoryClearing"
        >
          <pw-icon name="clear_all" />
          <span>{{ $t("clear_all") }}</span>
        </button>
        <v-popover>
          <button
            class="tooltip-target icon"
            type="button"
            :aria-label="$t('sort')"
            v-tooltip="$t('sort')"
          >
            <pw-icon name="sort" />
          </button>
          <template slot="popover">
            <div>
              <button class="icon" @click="sort_by_label()" v-close-popover>
                <pw-icon name="sort-by-alpha" />
                <span>{{ $t("label") }}</span>
              </button>
            </div>
            <div>
              <button class="icon" @click="sort_by_time()" v-close-popover>
                <pw-icon name="clock" />
                <span>{{ $t("time") }}</span>
              </button>
            </div>
            <div>
              <button class="icon" @click="sort_by_status_code()" v-close-popover>
                <pw-icon name="sparkles" />
                <span>{{ $t("status") }}</span>
              </button>
            </div>
            <div>
              <button class="icon" @click="sort_by_url()" v-close-popover>
                <pw-icon name="language" />
                <span>{{ $t("url") }}</span>
              </button>
            </div>
            <div>
              <button class="icon" @click="sort_by_path()" v-close-popover>
                <pw-icon name="timeline" />
                <span>{{ $t("path") }}</span>
              </button>
            </div>
            <div v-if="showMore">
              <button class="icon" @click="sort_by_duration()" v-close-popover>
                <pw-icon name="timer" />
                <span>{{ $t("duration") }}</span>
              </button>
            </div>
            <div>
              <button class="icon" @click="toggleCollapse()">
                <pw-icon :name="!showMore ? 'first-page' : 'last-page'" />
                <span>{{ !showMore ? $t("show_more") : $t("hide_more") }}</span>
              </button>
            </div>
          </template>
        </v-popover>
      </div>
      <div class="flex-wrap" v-else>
        <label for="clear-history-button" class="info">
          {{ $t("are_you_sure") }}
        </label>
        <div>
          <button
            class="icon"
            id="confirm-clear-history-button"
            type="button"
            :aria-label="$t('yes')"
            @click="clearHistory"
            v-tooltip="$t('yes')"
          >
            <pw-icon name="done" />
          </button>
          <button
            class="icon"
            id="reject-clear-history-button"
            type="button"
            :aria-label="$t('no')"
            @click="disableHistoryClearing"
            v-tooltip="$t('no')"
          >
            <pw-icon name="close" />
          </button>
        </div>
      </div>
    </div>
  </pw-section>
</template>

<style scoped lang="scss">
.virtual-list {
  max-height: calc(100vh - 300px);

  [readonly] {
    cursor: default;
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s ease;
}

.fade-enter,
.fade-leave-to {
  opacity: 0;
}

ul,
ol {
  flex-direction: column;
  margin: 0;
}

.entry {
  margin: 0;
  padding: 6px 4px 8px;
  border-bottom: 1px solid var(--brd-color);
  border-radius: var(--radius-sm);

  &:last-child {
    border-bottom: 0;
  }

  &:hover {
    background-color: var(--bg-dark-color);
  }

  input {
    min-height: 26px;
    height: 26px;
    padding: 3px 6px;
    border-color: transparent;
    background-color: transparent;
    font-size: 11.5px;

    &:hover,
    &:focus {
      border-color: var(--brd-color);
      background-color: var(--bg-color);
    }
  }

  .icon {
    width: 28px;
    min-width: 28px;
    height: 28px;
    padding: 0;
  }
}

.stared {
  color: var(--warning-color) !important;
}

.method-list-item {
  position: relative;

  span {
    position: absolute;
    top: 5px;
    right: 6px;
    padding: 2px 5px;
    border-radius: 4px;
    background-color: var(--ac-soft);
    color: var(--ac-color);
    font-family: var(--font-mono);
    font-size: 10px;
    font-weight: 600;
    pointer-events: none;
  }
}

#filter-history input {
  background-color: var(--bg-color);
}

@media (max-width: 720px) {
  .virtual-list.filled {
    min-height: 320px;
  }

  .labels {
    display: none;
  }
}
</style>

<script>
import { findStatusGroup } from "../../pages/index"

const updateOnLocalStorage = (propertyName, property) =>
  window.localStorage.setItem(propertyName, JSON.stringify(property))

// Pre-request scripts can hold baked environment values (tokens, passwords);
// never persist their body in the history.
const sanitizeHistoryEntry = entry => ({ ...entry, preRequestScript: "" })

const loadHistory = () => {
  try {
    const stored = JSON.parse(window.localStorage.getItem("history")) || []
    return Array.isArray(stored) ? stored.map(sanitizeHistoryEntry) : []
  } catch (error) {
    return []
  }
}

export default {
  components: {
    "pw-section": () => import("../layout/section"),
    VirtualList: () => import("vue-virtual-scroll-list"),
  },
  data() {
    return {
      history: loadHistory(),
      filterText: "",
      showFilter: false,
      isClearingHistory: false,
      reverse_sort_label: false,
      reverse_sort_time: false,
      reverse_sort_status_code: false,
      reverse_sort_url: false,
      reverse_sort_path: false,
      reverse_sort_duration: false,
      showMore: false,
    }
  },
  computed: {
    filteredHistory() {
      return this.history.filter(entry => {
        const filterText = this.filterText.toLowerCase()
        return Object.keys(entry).some(key => {
          let value = entry[key]
          value = typeof value !== "string" ? value.toString() : value
          return value.toLowerCase().includes(filterText)
        })
      })
    },
  },
  methods: {
    clearHistory() {
      this.history = []
      this.filterText = ""
      this.disableHistoryClearing()
      updateOnLocalStorage("history", this.history)
      this.$toast.error(this.$t("history_deleted"), {
        icon: "delete",
      })
    },
    useHistory(entry) {
      this.$emit("useHistory", entry)
    },
    findEntryStatus(entry) {
      const foundStatusGroup = findStatusGroup(entry.status)
      return (
        foundStatusGroup || {
          className: "",
        }
      )
    },
    deleteHistory(entry) {
      this.history.splice(this.history.indexOf(entry), 1)
      if (this.history.length === 0) {
        this.filterText = ""
      }
      updateOnLocalStorage("history", this.history)
      this.$toast.error(this.$t("deleted"), {
        icon: "delete",
      })
    },
    addEntry(entry) {
      this.history.push(sanitizeHistoryEntry(entry))
      updateOnLocalStorage("history", this.history)
    },
    enableHistoryClearing() {
      if (!this.history || !this.history.length) return
      this.isClearingHistory = true
    },
    disableHistoryClearing() {
      this.isClearingHistory = false
    },
    sort_by_time() {
      let byDate = this.history.slice(0)
      byDate.sort((a, b) => {
        const timeA = a.createdAt || 0
        const timeB = b.createdAt || 0
        if (this.reverse_sort_time) return timeB - timeA
        else return timeA - timeB
      })
      this.history = byDate
      this.reverse_sort_time = !this.reverse_sort_time
    },
    sort_by_status_code() {
      let byCode = this.history.slice(0)
      byCode.sort((a, b) => {
        if (this.reverse_sort_status_code) return b.status - a.status
        else return a.status - b.status
      })
      this.history = byCode
      this.reverse_sort_status_code = !this.reverse_sort_status_code
    },
    sort_by_url() {
      let byUrl = this.history.slice(0)
      byUrl.sort((a, b) => {
        if (this.reverse_sort_url) return a.url === b.url ? 0 : +(a.url < b.url) || -1
        else return a.url === b.url ? 0 : +(a.url > b.url) || -1
      })
      this.history = byUrl
      this.reverse_sort_url = !this.reverse_sort_url
    },
    sort_by_label() {
      let byLabel = this.history.slice(0)
      byLabel.sort((a, b) => {
        if (this.reverse_sort_label) return a.label === b.label ? 0 : +(a.label < b.label) || -1
        else return a.label === b.label ? 0 : +(a.label > b.label) || -1
      })
      this.history = byLabel
      this.reverse_sort_label = !this.reverse_sort_label
    },
    sort_by_path() {
      let byPath = this.history.slice(0)
      byPath.sort((a, b) => {
        if (this.reverse_sort_path) return a.path === b.path ? 0 : +(a.path < b.path) || -1
        else return a.path === b.path ? 0 : +(a.path > b.path) || -1
      })
      this.history = byPath
      this.reverse_sort_path = !this.reverse_sort_path
    },
    sort_by_duration() {
      let byDuration = this.history.slice(0)
      byDuration.sort((a, b) => {
        if (this.reverse_sort_duration)
          return a.duration === b.duration ? 0 : +(a.duration < b.duration) || -1
        else return a.duration === b.duration ? 0 : +(a.duration > b.duration) || -1
      })
      this.history = byDuration
      this.reverse_sort_duration = !this.reverse_sort_duration
    },
    toggleCollapse() {
      this.showMore = !this.showMore
    },
    toggleStar(entry) {
      entry.star = !entry.star
      updateOnLocalStorage("history", this.history)
    },
  },
}
</script>
