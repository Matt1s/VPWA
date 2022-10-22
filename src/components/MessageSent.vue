<template>
    <div class="row flex">
        <div class="message q-pa-md row justify-center">
            <q-avatar>
                <img src="https://cdn.quasar.dev/img/avatar.png">
            </q-avatar>
            <div class="message-content q-ml-md">
                <div class="message-header">
                    <div class="message-sender">{{ user.name }}</div>
                    <small>{{ time }}</small>
                </div>
                <div class="message-body">
                    {{ text }}
                </div>
            </div>
        </div>
    </div>
</template>
  
<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
    name: 'MessageSent',
    props: {
        time: {
            type: String,
            required: true
        },
        user: {
            type: Object,
            required: true
        },
        text: {
            type: String,
            required: true,
            writable: true
        },
        side: {
            type: String,
            default: 'left'
        }
    },
    beforeMount() {
        // text before mount
        let text = this.text.split(' ');
        text.forEach((word, index) => {
            if (word.startsWith('@')) {
                text[index] = `<span class="mention">${word}</span>`;
            }
        })
        let finalText = text.join(' ');
        //this.$props.text = finalText;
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

.mention {
    color: white;
    background-color: red;
    border-radius: 5px;
}
</style>
  