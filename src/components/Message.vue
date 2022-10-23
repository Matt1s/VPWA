<template>
    <div class="message q-pa-md row justify-center">
        <q-chat-message v-if="typingState" :bg-color="(side === 'left') ? 'secondary' : 'blue'"
            :sent="(side === 'right') ? true : false" @click="showDialog">
            <q-spinner-dots size="2rem" />
        </q-chat-message>

        <!-- DIALOG -->
        <q-dialog v-model="dialog" persistent>
            <q-card>
                <q-card-section class="row items-center">
                    <small class="text-black">{{author}} is typing...</small>
                </q-card-section>

                <q-card-section>
                    <p class="text-black">{{text}}</p>
                </q-card-section>

                <q-card-actions align="right">
                    <q-btn label="Close" color="primary" @click="dialog = false" />
                </q-card-actions>
            </q-card>
        </q-dialog>

        <q-chat-message :class="(mention === true) ? 'mentioned':null" v-if="!typingState" :text="[text]"
            :sent="(side === 'right') ? true : false" text-color="white"
            :bg-color="(side === 'left') ? 'secondary' : 'blue'">
            <template v-slot:name>
                <p class="q-ma-none">{{author}}</p>
            </template>
            <template v-slot:stamp>
                <small class="text-white">{{created_at}}</small></template>
            <template v-slot:avatar>
                <img class="q-message-avatar q-message-avatar--sent q-mx-sm" :src="avatar">
            </template>
        </q-chat-message>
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
        },
        typing: {
            type: Boolean,
            default: false
        },
        mention: {
            type: Boolean,
            default: false
        }
    },
    data() {
        return {
            typingState: this.typing,
            dialog: false,
        }
    },
    mounted() {
        setTimeout(() => {
            this.typingState = false;
        }, 2000);
        /* see all props */
        console.log(this.$props);
    },
    methods: {
        showDialog() {
            console.log('show dialog');
            this.dialog = true;
        }
    }
});
</script>

<style lang="scss" scoped>
.mentioned {
    font-weight: bold;
    border-bottom: 5px solid #f44336;

}
</style>
  