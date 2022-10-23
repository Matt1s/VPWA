<template>
    <q-item v-if="visible" clickable class="room-user">
        <q-avatar size="30px" class="q-mr-sm">
            <img :src=avatar>
        </q-avatar>

        <q-item-label>{{ name }}</q-item-label>
        <!-- STATUS -->
        <div class="status" :class=status></div>
        <q-menu touch-position context-menu anchor="top end" self="top start">
            <q-item clickable v-close-popup>
                <q-item-section class="warning" @click="removeUser">Kick user</q-item-section>
            </q-item>
            <q-separator />
            <q-item clickable v-close-popup>
                <q-item-section class="negative" @click="removeUser">Ban user</q-item-section>
            </q-item>
        </q-menu>
    </q-item>
</template>
  
<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
    name: 'RoomUser',
    data() {
        return {
            visible: true,
        }
    },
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
    },
    methods: {
        removeUser() {
            this.visible = false;
            console.log('User removed');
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

.status {
    width: 15px;
    height: 15px;
    border-radius: 50%;
    margin-left: auto
}

.online {
    background-color: #4BB543;
}

.dnd {
    background-color: #FF0000;
}

.offline {
    background-color: grey;
}
</style>
  