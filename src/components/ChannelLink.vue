<template>
  <q-item clickable :to="link">
    <q-item-section v-if="icon" avatar>
      <q-icon :name="icon" />
    </q-item-section>

    <q-item-section>
      <q-item-label>{{ title }}</q-item-label>
      <q-icon v-if="channel_type === 'public'" name="lockperson" avatar />
      <q-icon v-if="channel_type === 'private'" name="lock" avatar />
    </q-item-section>



    <q-menu touch-position context-menu>
      <q-list dense style="min-width: 100px">
        <q-item clickable v-close-popup>
          <q-item-section>Rename channel</q-item-section>
        </q-item>
        <q-item clickable v-close-popup>
          <q-item-section class="negative">Leave channel</q-item-section>
        </q-item>
        <q-separator />
        <q-item clickable>
          <q-item-section>Preferences</q-item-section>
          <q-item-section side>
            <q-icon name="keyboard_arrow_right" />
          </q-item-section>

          <q-menu anchor="top end" self="top start">
            <q-item clickable class="warning text-bold">Kick user</q-item>
            <q-separator />
            <q-item clickable class="negative text-bold">Ban user</q-item>
          </q-menu>

        </q-item>
        <q-separator />

        <q-item clickable v-close-popup>
          <q-item-section class="negative text-bold">Destroy channel</q-item-section>
        </q-item>
      </q-list>
    </q-menu>
  </q-item>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'ChannelLink',
  props: {
    title: {
      type: String,
      required: true
    },

    link: {
      type: String,
      default: '#'
    },

    icon: {
      type: String,
      default: 'tag'
    },

    channel_type: {
      type: String,
      default: ''
    }
  }
});
</script>

<style lang="scss">
.negative {
  color: $negative;
}

.warning {
  color: $warning;
}
</style>
