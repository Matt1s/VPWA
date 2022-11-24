<template>
    <!-- Load more messages -->
    <q-btn
        v-if="isOnTop"
        class="q-mt-md"
        color="primary"
        label="Load more messages"
        @click="loadMoreMessagesClicked"
    />
    <q-scroll-area ref="area" style="width: 100%; height: calc(100vh - 150px)">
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
import { QScrollArea } from 'quasar'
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
      isOnTop: true
    }
  },
  watch: {
    messages: {
      handler () {
        this.$nextTick(() => this.scrollMessages())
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
      const area = this.$refs.area as QScrollArea
      area && area.setScrollPercentage('vertical', 1.1)
      this.onTop()
    },
    isMine (message: SerializedMessage): string {
      if (message.author.id === this.currentUser) {
        return 'right'
      } else {
        return 'left'
      }
    },
    onTop () {
      console.log('onTop')
    },
    async loadMoreMessagesClicked () {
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
