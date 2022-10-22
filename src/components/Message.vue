<template>
    <div class="message q-pa-md row justify-center">
        <q-avatar>
            <img :src="avatar">
        </q-avatar>
        <div class="message-content q-ml-md">
            <div class="message-header">
                <div class="message-sender"><strong>{{author}}</strong></div>
                <div class="message-time">{{created_at}}</div>
            </div>
            <div class="message-body">
                {{text}}
            </div>
        </div>
    </div>
</template>
  
<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
    name: 'Message',

    props: {
        side: {
            type: String,
            default: 'left'
        },
        author: {
            type: String,
            default: 'User'
        },
        text: {
            type: String,
            default: ''
        },
        created_at: {
            type: String,
            default: ''
        },
        avatar: {
            type: String,
            default: 'https://cdn.quasar.dev/img/avatar.png'
        }
    }
});
</script>

<style lang="scss">
.message {
    background-color: #fff;
    border-radius: 1rem;
    margin-bottom: 1rem;
    background-color: $secondary;
    align-items: center;
    width: fit-content;
    color: white
}
</style>
  