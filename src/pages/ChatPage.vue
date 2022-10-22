<template>
  <q-page class="flex column flex-center">
    <div class="chat-view">
      <div class="row flex" v-for="(message, index) in messages" :key="index">
        <Message :text="message.text" :created_at="message.created_at" />
      </div>
    </div>
    <div class="writing-view flex justify-around">
      <q-avatar>
        <img src="https://cdn.quasar.dev/img/avatar.png">
      </q-avatar>
      <!-- input -->
      <q-input ref="inputMessage" rounded bg-color='black' outlined color="white" v-model="typedMessage">

      </q-input>
      <!-- send button -->
      <q-btn color="primary" label="Send" icon="send" @click="sendMessage" />
    </div>
  </q-page>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import Message from 'src/components/Message.vue'
import { date } from 'quasar'
let dateNow = Date.now()

export default defineComponent({
  name: 'ChatPage',

  components: {
    Message
  },

  data() {
    return {
      messages: [] as Array<any>,
      typedMessage: '',
      messageTime: date.formatDate(dateNow, 'HH:mm')
    }
  },
  /* on send message */
  methods: {
    sendMessage() {
      if (this.typedMessage.length < 1) return;

      this.messages.push({ text: this.typedMessage, created_at: this.messageTime });
      this.typedMessage = '';
    }
  }
})
</script>

<style lang="scss">
.q-page {
  padding: 1rem;
}

.chat-view {
  flex: 20;
  width: 100%;
}

.writing-view {
  flex: 1;
  width: 100%;
  background-color: #fff;
  border-radius: 1rem;
  background-color: $secondary;
  align-items: center;
  position: absolute;
  bottom: 10px;
}

.q-input {
  width: 80%;
}

.q-field__native {
  color: $text;
}

.chat-messages,
.chat-view {
  /* column reverse */
  flex-direction: column-reverse;
}
</style>