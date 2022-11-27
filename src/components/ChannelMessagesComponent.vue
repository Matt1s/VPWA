<template>
    <!-- Load more messages -->
    <q-scroll-area id="chatArea" style="width: 100%; height: calc(100vh - 150px)">
      <q-scroll-observer @scroll="onScroll" />
      <div style="width: 100%; margin: 0 auto;">
        <MessageSent v-for="message in messages"
          :key="message.id"
          :author="message.author.nickname"
          :text="message.content"
          :created_at="message.createdAt"
          :side="isMine(message)"
          :mention="message.mentioned"
        ></MessageSent>
      </div>
    </q-scroll-area>
  </template>

<script lang="ts">
import { scroll } from 'quasar'
const { setVerticalScrollPosition, getScrollHeight } = scroll
import { SerializedMessage } from 'src/contracts'
import { defineComponent, PropType } from 'vue'
import { mapActions } from 'vuex'
import MessageSent from './MessageSent.vue'

export default defineComponent({
  name: 'ChannelMessagesComponent',
  components: {
    MessageSent
  },
  props: {
    messages: {
      type: Array as PropType<SerializedMessage[]>,
      default: () => []
    }
  },
  data () {
    return {
      loadingMore: false
    }
  },
  watch: {
    messages: {
      handler () {
        if (!this.loadingMore) {
          this.$nextTick(() => this.scrollMessages())
        }
      },
      deep: true
    }
  },
  computed: {
    currentUser () {
      return this.$store.state.auth.user?.id
    }
  },
  methods: {
    scrollMessages () {
      // scroll to bottom
      const chatArea = document.querySelector('#chatArea > .q-scrollarea__container')
      if (chatArea) {
        setVerticalScrollPosition(chatArea, chatArea.scrollHeight)
      }
    },
    onScroll (info: any) {
      const chatArea = document.querySelector('#chatArea > .q-scrollarea__container')
      const fromTop = info.position.top
      if (fromTop === 0) {
        // load more messages
        this.loadMoreMessagesClicked()
        // set scroll to 100 to avoid infinite scroll
        if (chatArea) {
          setVerticalScrollPosition(chatArea, 100)
        }
      // if is on bottom
      } else if (chatArea && ((fromTop + 1500) <= getScrollHeight(chatArea))) {
        console.log('bottom')
        this.loadingMore = false
      }
    },
    isMine (message: SerializedMessage): string {
      if (message.author.id === this.currentUser) {
        return 'right'
      } else {
        return 'left'
      }
    },
    async loadMoreMessagesClicked () {
      this.loadingMore = true
      const oldestMessage = this.messages[0]
      console.log('loading older messages than id: ' + oldestMessage.id)
      console.log('load more messages clicked')
      console.log(oldestMessage)
      await this.loadMoreMessages({ channel: this.$store.state.channels.active, message: oldestMessage })
    },
    ...mapActions('channels', ['loadMoreMessages'])
  }
})
</script>
