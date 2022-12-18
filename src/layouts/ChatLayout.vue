<template>
  <div class="WAL position-relative" :style="{ height: $q.screen.height + 'px' }">
    <q-layout view="lHr LpR lFr" class="WAL__layout shadow-3" container>
      <q-header elevated>
        <q-toolbar class="top-toolbar">
          <q-btn flat dense round icon="menu" aria-label="Menu" @click="toggleLeftDrawer" />

          <small class="toolbar-text">{{ activeChannel ? "#" + activeChannel : 'no channel selected' }}</small>

          <!--div>Pakán & Taraba</div-->

          <q-btn flat dense round icon="info" aria-label="info" @click="toggleRightDrawer" />
        </q-toolbar>
      </q-header>

      <!-- LEFT DRAWER -->
      <q-drawer v-model="leftDrawerOpen" show-if-above :width="300" :breakpoint="800">
        <q-btn round flat icon="more_vert">
          <q-menu auto-close :offset="[110, 8]">
            <q-list style="min-width: 150px">
              <q-item clickable @click="logout">
                <q-item-section>Logout</q-item-section>
              </q-item>
            </q-list>
          </q-menu>
        </q-btn>
        <q-scroll-area class="drawer-scroll-area">
          <q-list>
            <q-item-label header class="flex justify-between align-center">
              <p class="q-ma-none text-black flex justify-center items-center">Rooms</p>
              <!-- CREATE ICON -->
              <q-btn style="background-color: black" dense flat icon="add"
                @click="createChannelDialog = !createChannelDialog" />
            </q-item-label>
            <q-list>
              <q-item class="no-padding" v-for="(channel, index) in invitations" :key="index">
                <InvitationLink :title="channel" />
              </q-item>
              <q-item v-for="(channel, index) in channels" :key="index" clickable @click="setActiveChannel(channel)">
                <ChannelLink v-bind="channel" :title="channel" clickable v-ripple
                  :lastMessageOf=lastMessageOf(channel)?.content />
              </q-item>
            </q-list>
          </q-list>
        </q-scroll-area>
        <!-- LOGOUT -->
        <q-btn class="absolute-bottom logout-button" outlined flat icon="warning">
          <q-item class="logout-text" clickable @click="logout">
            <q-item-section class="text-bold text-white">Logout</q-item-section>
          </q-item>
        </q-btn>
        <q-img class="absolute-top" src="https://cdn.quasar.dev/img/material.png" style="height: 150px">
          <div class="absolute-bottom bg-transparent">
            <q-avatar size="56px" class="q-mb-sm">
              <img src="https://cdn.quasar.dev/img/boy-avatar.png">
            </q-avatar>
            <div class="text-weight-bold">{{ currentUser }}</div>
          </div>
        </q-img>
      </q-drawer>

      <!-- RIGHT DRAWER -->
      <q-drawer class="d-details" v-model="rightDrawerOpen" show-if-above :width="300" :breakpoint="800" side="right">
        <q-list>
          <q-item-label header>
            Users
          </q-item-label>
          <!-- DISPLAY USERS -->
          <RoomUser v-for="user in channelUsers" :key="user" :name="user.name" :status="user.status" />
        </q-list>
        <q-btn class="q-mt-md btn-change-status" color="primary" label="Change status"
          @click="alertStatus = true, userStatus(), userMentions()" />
      </q-drawer>

      <q-page-container class="bg-grey-2">
        <router-view />
      </q-page-container>

      <!-- CREATE CHANNEL DIALOG -->
      <q-dialog v-model="createChannelDialog" position="top">
        <q-card>
          <q-card-section>
            <div class="text-h6">Create channel</div>
          </q-card-section>

          <q-card-section class="q-pt-none">
            <q-input v-model="channelName" label="Channel name" />
          </q-card-section>

          <!-- public or private switch -->
          <q-card-section class="q-pt-none">
            <q-toggle v-model="isPrivate" label="Private" />
          </q-card-section>

          <q-card-actions align="center">
            <q-btn label="Cancel" color="primary" v-close-popup />
            <q-btn label="Confirm" color="primary" @click="saveNewChannel" v-close-popup />
          </q-card-actions>
        </q-card>
      </q-dialog>

      <!-- STATUS DIALOG -->
      <q-dialog v-model="alertStatus" position="bottom">
        <q-card>
          <q-card-section>
            <div class="text-h6">Alert</div>
          </q-card-section>

          <q-card-section class="q-pt-none list-radio-btn">
            <!-- RADIO BUTTONS -->
            <q-radio v-model="mentions" val="enabled" label="Mention enabled"
              @click="changeMentionsSettings('enabled')" />
            <q-radio v-model="mentions" val="disabled" label="Mentions disabled"
              @click="changeMentionsSettings('disabled')" />
          </q-card-section>

          <q-card-section class="q-pt-none list-radio-btn">
            <q-card-section class="q-pt-none list-radio-btn">
              <!-- RADIO BUTTONS -->
              <q-radio v-model="status" val="online" label="Online" @click="changeUserStatus('online')" />
              <q-radio v-model="status" val="dnd" label="Do not disturb" @click="changeUserStatus('dnd')" />
              <q-radio v-model="status" val="offline" label="Offline" @click="changeUserStatus('offline')" />
            </q-card-section>
          </q-card-section>
        </q-card>
      </q-dialog>

      <q-footer>

        <q-toolbar class="text-black row">
          <q-input id="input-field-chat" v-model="message" :disable="loading" @keydown.enter.prevent="send" rounded
            outlined dense class="WAL__field col-grow q-mr-sm" bg-color="white" placeholder="Type a message" />
          <q-btn :disable="loading" @click="send" round flat icon="send" />
        </q-toolbar>
      </q-footer>
    </q-layout>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
import RoomUser from '../components/RoomUser.vue'
import ChannelLink from '../components/ChannelLink.vue'
import InvitationLink from '../components/InvitationLink.vue'
import { mapActions, mapGetters, mapMutations } from 'vuex'

export default defineComponent({
  name: 'ChatLayout',
  components: {
    RoomUser,
    ChannelLink,
    InvitationLink
  },

  mounted () {
    this.sendPartialMessage()
  },

  setup () {
    const leftDrawerOpen = ref(true)
    const rightDrawerOpen = ref(false)
    return {
      leftDrawerOpen,
      rightDrawerOpen,
      toggleLeftDrawer () {
        leftDrawerOpen.value = !leftDrawerOpen.value
      },
      toggleRightDrawer () {
        rightDrawerOpen.value = !rightDrawerOpen.value
      }
    }
  },

  data () {
    return {
      alertStatus: false,
      message: '',
      loading: false,
      isPrivate: false,
      createChannelDialog: false,
      channelName: '',
      status: '',
      mentions: ''
    }
  },
  computed: {
    ...mapGetters('auth', {
      userGlobal: 'getUserAccount'
    }),
    ...mapGetters('channels', {
      channels: 'joinedChannels',
      lastMessageOf: 'lastMessageOf',
      partialMessages: 'partialMessages'
    }),
    activeChannel () {
      return this.$store.state.channels.active
    },
    invitations () {
      return this.$store.state.channels.invitations
    },
    currentUser () {
      const user = this.$store.state.auth.user
      try {
        if (user != null) {
          return user.nickname
        } else {
          return 'Not logged in'
        }
      } catch (e) {
        return 'Not logged in'
      }
    },
    channelUsers () {
      const channel = this.$store.state.channels.active
      if (channel) {
        const users = this.$store.state.channels.users[channel] as any
        return users
      } else {
        return []
      }
    }
  },
  methods: {
    async changeUserStatus (status: string) {
      const user = await this.$store.state.auth.user
      await this.changeStatus({ user, status })
      this.$store.commit('channels/CHANGE_STATUS', { user, status })
    },

    async changeMentionsSettings (mentions: string) {
      const user = await this.$store.state.auth.user
      this.changeMentionSettings({ user, mentions })
      this.$store.commit('channels/CHANGE_MENTION_SETTINGS', { user, mentions })
    },

    async userStatus () {
      const status = this.userGlobal.status
      const ws_status = await this.$store.state.auth.user?.status
      if (status == null) return
      this.status = ws_status === undefined ? status : ws_status
    },

    async userMentions () {
      const mentions = this.userGlobal.mentions
      const ws_mentions = await this.$store.state.auth.user?.mentions
      this.mentions = ws_mentions === undefined ? mentions : ws_mentions
      console.log('userMentions', ws_mentions)
    },

    async saveNewChannel () {
      console.log('creating new channel:', this.channelName)

      const currentUser = this.$store.state.auth.user
      if (currentUser != null) {
        await this.create({
          name: this.channelName,
          userId: currentUser.id,
          isPrivate: this.isPrivate
        })
        await this.$store.dispatch('channels/join', this.channelName, {
          root: true
        })
      }

      this.createChannelDialog = false
    },
    analyzeCommand (command: string) {
      const availableCommands = ['list', 'leave', 'cancel', 'create', 'invite']
      const commandName = command.split('/')[1]
      if (commandName.split(' ').length > 2) {
        console.log('Too many arguments')
        return
      } else if (commandName.split(' ')[0] === 'invite') {
        // get the user to invite
        const userToInvite = command.split(' ')[1]
        console.log('user to invite', userToInvite)
        this.invite({ channelName: this.$store.state.channels.active, username: userToInvite })
        return
      }
      console.log('analysing command', commandName)

      if (availableCommands.includes(commandName)) {
        if (commandName === 'list') {
          console.log('list command')
          this.toggleRightDrawer()
        } else if (commandName === 'cancel') {
          this.leaveChannel()
        } else if (commandName === 'create') {
          console.log('create command')
          this.createChannelDialog = true
        }
      } else {
        this.$q.notify({
          message: 'Wrong command',
          color: 'negative',
          position: 'top-right'
        })
      }
    },
    async leaveChannel () {
      console.log('leaving channel')
      const currentUser = this.$store.state.auth.user
      const currentChannel = this.$store.state.channels.active
      if (currentUser != null) {
        await this.leave({
          channel: currentChannel,
          userId: currentUser.id
        })
      }
    },
    async send () {
      this.loading = true

      if (this.message.startsWith('/')) {
        this.analyzeCommand(this.message)
      } else if (this.message !== '') {
        await this.addMessage({ channel: this.activeChannel, message: this.message })
        console.log('Message sent: ', this.message, 'Channel: ', this.activeChannel)
      }
      this.message = ''
      this.loading = false
    },

    // create #input-field-chat listener
    async sendPartialMessage () {
      if (this.message.length > 0) {
        console.log('sending partial message')
        await this.partialMessage({ channel: this.activeChannel, message: this.message, user: this.currentUser })
      }
      setTimeout(this.sendPartialMessage, 1000)
    },

    ...mapMutations('channels', {
      setActiveChannel: 'SET_ACTIVE'
    }),
    ...mapActions('auth', ['logout']),
    ...mapActions('channels', ['addMessage']),
    ...mapActions('channels', ['create']),
    ...mapActions('channels', ['leave']),
    ...mapActions('channels', ['invite']),
    ...mapActions('channels', ['changeStatus']),
    ...mapActions('channels', ['changeMentionSettings']),
    ...mapActions('channels', ['partialMessage'])
  }
})
</script>

<style lang="sass">
.WAL
  width: 100%
  height: 100%
  padding-top: 20px
  padding-bottom: 20px
  background-image: url('../assets/images/back-login-desktop.jpg')
  &__layout
    margin: 0 auto
    z-index: 4000
    height: 100%
    width: 90%
    max-width: 1400px
    border-radius: 5px
  &__field.q-field--outlined .q-field__control:before
    border: none
  .q-drawer--standard
    .WAL__drawer-close
      display: none
@media (max-width: 850px)
  .WAL
    padding: 0
    &__layout
      width: 100%
      border-radius: 0
@media (min-width: 691px)
  .WAL
    &__drawer-open
      display: none
.conversation__summary
  margin-top: 4px
.conversation__more
  margin-top: 0!important
  font-size: 1.4rem

</style>

<style lang="scss">
.partial-messages {
  background-color: blue;
}

.drawer-scroll-area {
  height: calc(100% - 150px) !important;
  margin-top: 100px;
  background-color: $text;
  box-shadow: 2px 0 5px 0 rgba(0, 0, 0, 0.26);
}

.q-layout {
  background-color: $primary;
}

.logout-button {
  background-color: $negative;
}

.logout-text {
  margin: 0
}

.no-padding {
  padding: 0
}

.q-drawer--right {
  color: $text;
  background-color: transparent;
}

.d-rooms {
  background-color: $secondary;
}

.d-details {
  background-color: $secondary;
  color: $text;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;

  & .q-list {
    width: 100%;
  }

  .btn-logout {
    width: 100%;
    background-color: red !important;
  }
}

.btn-change-status {
  margin-top: auto;
  margin-bottom: 1rem;
}

.q-footer {
  background-color: $secondary;
}

.toolbar-text {
  color: white;
  font-size: 1em
}

.top-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 1rem;
}
</style>
