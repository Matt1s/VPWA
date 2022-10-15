<template>
  <q-layout view="lHh Lpr lFf">

    <q-page-container>
      <router-view />
    </q-page-container>

  </q-layout>
</template>
  
<script lang="ts">
import { defineComponent, ref } from 'vue'

export default defineComponent({
  name: 'LoginLayout',

  setup() {

  }
})
</script>

<style>
/* background image */
.q-layout {
  background-image: url('~assets/images/back-login-desktop.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}
</style>  
  