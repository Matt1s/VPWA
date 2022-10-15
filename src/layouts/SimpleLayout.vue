<template>
    <q-layout view="lHh Lpr lFf">
  
      <q-page-container>
        <router-view />
      </q-page-container>
  
    </q-layout>
  </template>
    
  <script lang="ts">
  import { defineComponent } from 'vue'
  export default defineComponent({
    name: 'SimpleLayout',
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