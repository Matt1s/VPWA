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
          Essential Links
        </q-item-label>


      </q-list>
    </q-drawer>
  </q-layout>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
import ChannelLink from 'src/components/ChannelLink.vue'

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
    ChannelLink
  },
  setup() {
    const leftDrawerOpen = ref(true)
    const rightDrawerOpen = ref(false)
    return {
      channelLinks: channelList,
      leftDrawerOpen,
      toggleLeftDrawer() {
        leftDrawerOpen.value = !leftDrawerOpen.value
      },
      rightDrawerOpen,
      toggleRightDrawer() {
        rightDrawerOpen.value = !rightDrawerOpen.value
      }
    }
  }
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
}
</style>