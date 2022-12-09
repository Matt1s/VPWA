<template>
  <q-page class="row items-center justify-evenly">
    <channel-messages-component :messages="messages" />
  </q-page>
</template>

<script lang="ts">
import ChannelMessagesComponent from 'src/components/ChannelMessagesComponent.vue'
import { SerializedMessage } from 'src/contracts'
import { defineComponent } from 'vue'
import { useQuasar } from 'quasar'
import { mapGetters } from 'vuex'

export default defineComponent({
  components: { ChannelMessagesComponent },
  name: 'ChannelPage',

  setup () {
    const $q = useQuasar()
    return {}
  },

  watch: {
    // notification watch handler on change
    notification: {
      handler () {
        if (!this.$q.appVisible) {
          //if ((this.user[0].onlyMentions && this.notification.message.includes('@' + this.user[0].nickname)) || !this.user[0].onlyMentions) {
          if (this.notification.message.includes('@' + this.user[0].nickname)) {
            Notification.requestPermission().then(perm => {
              const notification_message = new Notification(
                'Channel:   ' +
                this.notification.channel +
                '\n' +
                'User:      ' +
                this.notification.userName,
                {
                  body: this.notification.message.substring(0, 20)
                }
              )
            }).catch(err => {
              console.log(err)
            })
          }
        }
      },
      deep: true
    }
  },

  notification () {
    return this.$store.state.channels.notification
  },

  computed: {
    ...mapGetters('auth', {
      user: 'getUser'
    }),

    messages (): SerializedMessage[] {
      const messages = this.$store.getters['channels/currentMessages']
      return messages
    },

    notification () {
      return this.$store.state.channels.notification
    }
  }
})
</script>
