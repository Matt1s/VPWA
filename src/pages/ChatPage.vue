<template>
  <q-page class="flex column flex-center">
    <div class="chat-view">
<<<<<<< HEAD
      <div class="row flex" v-for="(message, index) in messages" :key="index">
        <Message :text="message.text" :created_at="message.created_at" />
      </div>
=======
      <MessageSent v-for="message in messages" :key="message.time" v-bind="message" />
>>>>>>> master
    </div>

    <small align="left" v-if="isTyping">user is typing
      <q-spinner-dots color="grey" size="2em" />
    </small>
    <div class="writing-view flex justify-around">
      <q-avatar>
        <img src="https://cdn.quasar.dev/img/avatar.png">
      </q-avatar>
      <!-- input -->
      <q-input ref="inputMessage" rounded bg-color='black' outlined color="white" v-model="typedMessage">

      </q-input>
      <!-- send button -->
      <q-btn color="primary" label="Send" icon="send" @click="sendMessage" />
      <q-btn color="primary" label="Sim" icon="warning" @click="isTyping = !isTyping" />
    </div>
  </q-page>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
<<<<<<< HEAD
import Message from 'src/components/Message.vue'
import { date } from 'quasar'
let dateNow = Date.now()

=======
import MessageSent from 'src/components/MessageSent.vue'

const messages = [
  {
    user: { avatar: 'https://cdn.quasar.dev/img/avatar.png', name: 'Kubo' },
    time: '21. 10. 2000 18:35',
    side: 'right',
    text: 'lorem ipsum dolor sit amet consectetur @Matej adipisicing elit. Quisquam, quae.',
  },
  {
    user: { avatar: 'https://cdn.quasar.dev/img/avatar.png', name: 'Matej' },
    time: '12 minutes ago',
    side: 'right',
    text: 'lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quae.',
  },
]
>>>>>>> master
export default defineComponent({
  name: 'ChatPage',

  components: {
    Message
  },

  data() {
    return {
      messages: [] as Array<any>,
      typedMessage: '',
<<<<<<< HEAD
      messageTime: date.formatDate(dateNow, 'HH:mm')
=======
      isTyping: false,
      messages
>>>>>>> master
    }
  },
  methods: {
    /* on send message */
    sendMessage() {
<<<<<<< HEAD
      if (this.typedMessage.length < 1) return;

      this.messages.push({ text: this.typedMessage, created_at: this.messageTime });
      this.typedMessage = '';
    }
=======
      console.log(this.typedMessage);
      this.messages.push({
        user: { avatar: 'https://cdn.quasar.dev/img/avatar.png', name: 'Kubo' },
        time: '21. 10. 2000 18:35',
        side: 'right',
        text: this.typedMessage,
      })
      /* if message starts with / then it is a command */
      if (this.typedMessage.startsWith('/')) {
        console.log('Command detected');
        /* return command to parent */
        this.$emit('command', this.typedMessage);
      }
    },
>>>>>>> master
  }
})
</script>

<style lang="scss" scoped>
.q-page {
  padding: 1rem;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.chat-view {
  flex: 10;
  width: 100%;
  max-height: 80vh;
  height: 100%;
  overflow-y: scroll;
}

.writing-view {
  height: 10vh;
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