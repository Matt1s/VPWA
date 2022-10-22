<template>
    <q-item clickable class="room-user">
        <q-avatar size="30px" class="q-mr-sm">
            <img :src=avatar>
        </q-avatar>

        <q-item-label>{{ name }}</q-item-label>
    </q-item>
</template>
  
<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
    name: 'RoomUser',
    props: {
        name: {
            type: String,
            required: true
        },
        avatar: {
            type: String,
            default: '#'
        },
        status: {
            type: String,
            default: ''
        },

    }
});
</script>

<style scoped>
.room-user {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: flex-start;
}
</style>
  