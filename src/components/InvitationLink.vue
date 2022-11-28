<template>

    <!-- INVITATION -->
    <q-item bordered :class="pending">
      <q-item-section v-if="icon" avatar>
        <q-icon :name="icon" />
      </q-item-section>

      <q-item-section class="channel-data">
        <q-item-label><b class="text-black">{{ title }}</b></q-item-label>
        <div>
          <!-- ICON BUTTONS -->
          <q-btn v-if="pending" dense flat icon="check" @click="joinChannel(title)"  />
          <q-btn v-if="pending" dense flat icon="close" @click="removeInvitation(title)"/>
          <q-icon v-if="!pending" name="public" avatar>
            <small>public</small>
          </q-icon>
        </div>
      </q-item-section>
    </q-item>
    </template>

<script lang="ts">
import { defineComponent } from 'vue'
import { mapActions } from 'vuex'

export default defineComponent({
  name: 'InvitationLink',
  props: {
    title: {
      type: String,
      required: true
    },

    icon: {
      type: String,
      default: 'tag'
    }

  },
  data () {
    return {
      visible: true,
      pending: 'pending',
      renameDialog: false,
      newTitle: ''
    }
  },
  methods: {
    async joinChannel (title: string) {
      this.visible = false
      const userId = this.$store.state.auth.user?.id
      await this.$store.dispatch('channels/join', title, {
        root: true
      })
      this.acceptInvitation({ channelName: title, userId })
    },
    async removeInvitation (title: string) {
      this.visible = false
      const userId = this.$store.state.auth.user?.id
      this.rejectInvitation({ channelName: title, userId })
    },
    ...mapActions('channels', ['acceptInvitation']),
    ...mapActions('channels', ['rejectInvitation'])
  }
})
</script>

  <style lang="scss">
  .pending {
    background-color: #bdff6c;
    width: 100%;
    /* animate color loop */
    animation: colorloop 5s ease-in-out infinite;

  }
  .channel-data {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    max-width: 200px;
    position: relative;
    left: -1.5rem;
  }

  @keyframes colorloop {
    0% {
      background-color: #bdff6c;
    }

    50% {
      background-color: #75c018;
    }

    100% {
      background-color: #bdff6c;
    }
  }
  </style>
