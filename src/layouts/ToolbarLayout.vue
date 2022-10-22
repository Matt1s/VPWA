<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated>
      <q-toolbar>
        <q-btn flat dense round icon="menu" aria-label="Menu" @click="toggleLeftDrawer" />

        <q-toolbar-title>
          Slack IRC
        </q-toolbar-title>

        <div>Pakán & Taraba</div>

        <q-btn flat dense round icon="info" aria-label="info" @click="toggleRightDrawer" />
      </q-toolbar>
    </q-header>

    <!-- LEFT DRAWER -->
    <q-drawer v-model="leftDrawerOpen" show-if-above :width="300" :breakpoint="400">
      <q-scroll-area style="height: calc(100% - 150px); margin-top: 150px; border-right: 1px solid #ddd">
        <q-list>
          <q-item-label header>
            Rooms
          </q-item-label>

          <ChannelLink v-for="link in channelLinks" :key="link.title" v-bind="link" exact />
        </q-list>
      </q-scroll-area>

      <q-img class="absolute-top" src="https://cdn.quasar.dev/img/material.png" style="height: 150px">
        <div class="absolute-bottom bg-transparent">
          <q-avatar size="56px" class="q-mb-sm">
            <img src="https://cdn.quasar.dev/img/boy-avatar.png">
          </q-avatar>
          <div class="text-weight-bold">User</div>
        </div>
      </q-img>
    </q-drawer>

    <q-page-container>
      <keep-alive>
        <router-view :key="$route.fullPath" />
      </keep-alive>
    </q-page-container>

    <!-- RIGHT DRAWER -->
    <q-drawer class="d-details" v-model="rightDrawerOpen" show-if-above bordered side="right">
      <q-list>
        <q-item-label header>
          Users
        </q-item-label>
        <RoomUser v-for="user in users" :key="user.name" v-bind="user" />
      </q-list>
      <!-- STATUS DIALOG -->
      <q-dialog v-model="changeStatus" persistent position="bottom">
        <q-card>
          <q-card-section>
            <div class="text-h6">Alert</div>
          </q-card-section>

          <q-card-section class="q-pt-none list-radio-btn">
            <!-- RADIO BUTTONS -->
            <q-radio v-model="status" val="online" label="Online" />
            <q-radio v-model="status" val="dnd" label="Do not disturb" />
            <q-radio v-model="status" val="offline" label="Offline" />
          </q-card-section>

          <q-card-actions align="center">
            <q-btn label="Cancel" color="primary" v-close-popup />
            <q-btn label="Confirm" color="primary" v-close-popup />
          </q-card-actions>
        </q-card>
      </q-dialog>
      <q-btn class="q-mt-md btn-change-status" color="primary" label="Change status" @click="changeStatus = true" />
      <!-- Logout button -->
      <q-btn color="primary" label="Logout" class="btn-logout" icon="logout" @click="goToLogin()" />
    </q-drawer>
  </q-layout>
</template>

<script lang="ts">
import { useRouter } from 'vue-router'
import { defineComponent, ref } from 'vue'
import EssentialLink from 'src/components/EssentialLink.vue'
import RoomUser from 'src/components/RoomUser.vue'
import ChatPage from '../pages/ChatPage.vue'
import ChannelLink from 'src/components/ChannelLink.vue'
const linksList = [
  {
    title: 'Docs',
    caption: 'quasar.dev',
    icon: 'school',
    link: 'https://quasar.dev'
  },
  {
    title: 'Github',
    caption: 'github.com/quasarframework',
    icon: 'code',
    link: 'https://github.com/quasarframework'
  },
  {
    title: 'Discord Chat Channel',
    caption: 'chat.quasar.dev',
    icon: 'chat',
    link: 'https://chat.quasar.dev'
  },
  {
    title: 'Forum',
    caption: 'forum.quasar.dev',
    icon: 'record_voice_over',
    link: 'https://forum.quasar.dev'
  },
  {
    title: 'Twitter',
    caption: '@quasarframework',
    icon: 'rss_feed',
    link: 'https://twitter.quasar.dev'
  },
  {
    title: 'Facebook',
    caption: '@QuasarFramework',
    icon: 'public',
    link: 'https://facebook.quasar.dev'
  },
  {
    title: 'Quasar Awesome',
    caption: 'Community Quasar projects',
    icon: 'favorite',
    link: 'https://awesome.quasar.dev'
  }
]

const users = [
  {
    name: 'Kubo',
    avatar: 'https://cdn.quasar.dev/img/avatar.png',
    status: 'online'
  },
  {
    name: 'Matej',
    avatar: 'https://cdn.quasar.dev/img/avatar.png',
    status: 'dnd'
  },
  {
    name: 'Martin',
    avatar: 'https://cdn.quasar.dev/img/avatar.png',
    status: 'online'
  },
  {
    name: 'TestUser',
    avatar: 'https://cdn.quasar.dev/img/avatar.png',
    status: 'offline'
  },
]

const channelList = [
  {
    title: 'General',
    link: '/channel-1',
    channel_type: 'public'
  },
  {
    title: 'Development',
    link: '/channel-2',
    channel_type: 'private'
  },
  {
    title: 'Marketing',
    link: '/channel-3',
    channel_type: 'public',
  },
  {
    title: 'Design',
    link: '/channel-4',
    channel_type: 'private'
  },
  {
    title: 'School',
    link: '/channel-5',
    channel_type: 'public'
  }
]

export default defineComponent({
  name: 'ToolbarLayout',
  components: {
    RoomUser,
    ChatPage,
    ChannelLink
  },
  setup() {
    const leftDrawerOpen = ref(true)
    const rightDrawerOpen = ref(false)
    const goToLogin = () => {
      router.push('/login')
      console.log('logout')
    }
    return {
      channelLinks: channelList,
      leftDrawerOpen,
      toggleLeftDrawer() {
        leftDrawerOpen.value = !leftDrawerOpen.value
      },
      rightDrawerOpen,
      toggleRightDrawer() {
        rightDrawerOpen.value = !rightDrawerOpen.value
      },
    }
  },
  methods: {
    analyzeCommand(command: string) {
      let availableCommands = ['list', 'join', 'leave', 'nick', 'msg', 'me', 'help']
      let commandName = command.split('/')[1]
      console.log('analysing command', commandName)
      if (availableCommands.includes(commandName)) {
        if (commandName === 'list') {
          console.log('list command')
          this.toggleRightDrawer()
        }
      } else {
        this.$q.notify({
          message: 'Wrong command',
          color: 'negative',
          position: 'top-right',
        })
      }
    },
    captureCommands(command: string) {
      console.log('received command', command)
      this.analyzeCommand(command)
    },
  },
})
</script>

<style lang="scss">
/* background image */
.q-layout {
  background-color: $primary;
}

.q-drawer--right {
  background-color: transparent;
  color: $text;
  padding: 1rem;
}

.d-rooms {
  background-color: $secondary;

}

.d-details {
  background-color: $secondary;
  color: $text;
  border-radius: 1rem;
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
</style>