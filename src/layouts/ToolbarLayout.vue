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
    <q-drawer class="d-rooms" v-model="leftDrawerOpen" show-if-above bordered>
      <q-list>
        <q-item-label header>
          Rooms
        </q-item-label>

        <EssentialLink v-for="link in essentialLinks" :key="link.title" v-bind="link" />
      </q-list>
    </q-drawer>

    <q-page-container>
      <ChatPage @command="captureCommands" />
    </q-page-container>

    <!-- RIGHT DRAWER -->
    <q-drawer class="d-details" v-model="rightDrawerOpen" show-if-above bordered side="right">
      <q-list>
        <q-item-label header>
          Users
        </q-item-label>
        <RoomUser v-for="user in users" :key="user.name" v-bind="user" />
      </q-list>
      <!-- Logout button -->
      <q-btn color="primary" label="Logout" class="btn-logout" icon="logout" @click="goToLogin()" />
    </q-drawer>
  </q-layout>
</template>

<script lang="ts">
import { useRouter } from 'vue-router'
import { defineComponent, ref } from 'vue'
import { useQuasar } from 'quasar'
import EssentialLink from 'src/components/EssentialLink.vue'
import RoomUser from 'src/components/RoomUser.vue'
import ChatPage from '../pages/ChatPage.vue'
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
    status: 'online'
  },
  {
    name: 'Martin',
    avatar: 'https://cdn.quasar.dev/img/avatar.png',
    status: 'online'
  },
  {
    name: 'TestUser',
    avatar: 'https://cdn.quasar.dev/img/avatar.png',
    status: 'online'
  },
]

export default defineComponent({
  name: 'ToolbarLayout',
  components: {
    RoomUser,
    EssentialLink,
    ChatPage
  },
  setup() {
    const router = useRouter()
    const leftDrawerOpen = ref(false)
    const rightDrawerOpen = ref(false)
    const goToLogin = () => {
      router.push('/login')
      console.log('logout')
    }
    return {
      essentialLinks: linksList,
      users: users,
      goToLogin,
      leftDrawerOpen,
      toggleLeftDrawer() {
        leftDrawerOpen.value = !leftDrawerOpen.value
      },
      rightDrawerOpen,
      toggleRightDrawer() {
        rightDrawerOpen.value = !rightDrawerOpen.value
      }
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
        const $q = useQuasar()
        $q.notify({
          message: 'Hello new user!',
          color: 'positive',
          position: 'top-right',
        })
      }
    },
    captureCommands(command: string) {
      console.log('received command', command)
      this.analyzeCommand(command)
    }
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
</style>