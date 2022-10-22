<template>
  <q-page class="flex column flex-center">
    <div class="chat-view">
      <MessageSent side="left" />
      <MessageSent side="right" />
      <MessageSent side="left" />
      <MessageSent side="right" />
    </div>
    <div class="writing-view flex justify-around">
      <q-avatar>
        <img src="https://cdn.quasar.dev/img/avatar.png">
      </q-avatar>
      <!-- input -->
      <q-input rounded bg-color='black' outlined color="white" v-model="typedMessage">

      </q-input>
      <!-- send button -->
      <q-btn color="primary" label="Send" icon="send" @click="sendMessage" />
    </div>
  </q-page>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import MessageSent from 'src/components/MessageSent.vue'
export default defineComponent({
  name: 'ChatPage',

  components: {
    MessageSent
  },

  data() {
    return {
      typedMessage: '',
    }
  },
  /* on send message */
  methods: {
    sendMessage() {
      console.log(this.typedMessage);
      /* if message starts with / then it is a command */
      if (this.typedMessage.startsWith('/')) {
        console.log('Command detected');
        /* return command to parent */
        this.$emit('command', this.typedMessage);
      }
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