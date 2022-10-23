<template>
  <q-page class="flex column flex-center">
    <div class="chat-view">
      <!-- display alert from top -->
      <q-banner v-if="alert" class="bg-secondary text-white absolute text-center" style="z-index: 5; width: 95%;"
        rounded>
        <q-icon name="more" size="1.5rem" />
        <span class="q-ml-sm">Loading more messages</span>
      </q-banner>
      <div class="row flex message-holder" :class="message.side === 'left' ? 'message-left' : 'message-right' "
        v-for="(message, index) in messages" :key="index">
        <Message :text="message.text" :created_at="message.created_at" :side="message.side" :typing=message.typing
          :mention=message.mention />
      </div>
    </div>

    <small style="position: relative; top: -1rem;" align="center" v-if="isTyping">user is typing
      <q-spinner-dots color="grey" size="2em" />
    </small>
    <div class="writing-view flex justify-around">
      <q-avatar>
        <img src="https://cdn.quasar.dev/img/avatar.png">
      </q-avatar>
      <!-- input -->
      <q-input dark ref="inputMessage" rounded bg-color='black' outlined class="chat-input" v-model="typedMessage">
      </q-input>
      <!-- send button -->
      <q-btn color="primary" label="Send" icon="send" @click="sendMessage" />
      <q-btn color="warning" label="Receive" icon="warning" @click="testMessage" />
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
      alert: false,
      isTyping: false,
      messageTime: date.formatDate(dateNow, 'HH:mm')
    }
  },
  methods: {
    /* on send message */
    sendMessage() {
      console.log('send message')
      if (this.typedMessage.length < 1) return;
      this.messages.push({ text: this.typedMessage, created_at: this.messageTime, side: 'right' });
      console.log(this.typedMessage);

      /* if message starts with / then it is a command */
      if (this.typedMessage.startsWith('/')) {
        console.log('Command detected');
        /* return command to parent */
        this.$emit('command', this.typedMessage);
      }
      this.checkMessagesCount()
      this.typedMessage = '';
    },
    checkBeforeReceive(text: string, created_at: string, side: string, typing: boolean) {
      let mentionDetected = false;
      let newText = text.split(' ')
      /* check for mentions */
      newText.forEach((word: string, index) => {
        if (word.startsWith('@')) {
          console.log('Mention detected');
          mentionDetected = true;

        }
      });
      console.log(newText);
      this.messages.push({ text: text, created_at: created_at, side: side, typing: typing, mention: mentionDetected });
      console.log(mentionDetected)
      this.checkMessagesCount()
    },
    testMessage() {
      /* do something and after 1 second do something else */

      this.isTyping = true;
      setTimeout(() => {
        this.isTyping = false;
        /* notify */
        this.$q.notify({
          message: 'Mockup text',
          color: 'positive',
          caption: 'just now',
          avatar: 'https://cdn.quasar.dev/img/avatar.png',
          position: 'top-right',
          timeout: 5000,
          progress: true,
          actions: [
            { label: 'Reply', color: 'yellow', handler: () => { /* ... */ } },
            { label: 'Dismiss', color: 'white', handler: () => { /* ... */ } }
          ]
        })
      }, 2000);
      /* generate 50% chance to receive a message */
      let random = Math.floor(Math.random() * 2);
      if (random === 1) {
        this.checkBeforeReceive('Mockup text', this.messageTime, 'left', false)
      } else {
        this.checkBeforeReceive('Mockup mention @user', this.messageTime, 'left', true)
      }
      this.checkMessagesCount()
    },
    checkMessagesCount() {
      if (this.messages.length >= 10) {
        //this.messages.shift();
        this.alert = true
        setTimeout(() => {
          this.alert = false;
        }, 2000);
      }
    }
  }
})
</script>

<style lang="scss" scoped>
.q-page {
  padding: 1rem;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  justify-content: flex-start
}

.chat-input input {
  color: white
}

.chat-view {
  flex: 10;
  width: 100%;
  max-height: 80vh;
  height: 100%;
  overflow-y: scroll;
}

/* hide scrollbar */
.chat-view::-webkit-scrollbar {
  display: none;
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
  width: 60%;
}

.q-field__native {
  color: $text;
}

.chat-messages,
.chat-view {
  /* column reverse */
  flex-direction: column-reverse;
}

.message-holder {
  display: flex;
  flex-direction: column;
  width: 100%
}

.message-left {
  align-items: flex-start;
}

.message-right {
  align-items: flex-end;
}
</style>