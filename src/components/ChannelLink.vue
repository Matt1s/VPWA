<template>

  <!-- INVITATION -->
  <q-item bordered :class="pending" :to="link" v-if="visible && channel_type ==='invitation'">
    <q-item-section v-if="icon" avatar>
      <q-icon :name="icon" />
    </q-item-section>

    <q-item-section class="channel-data">
      <q-item-label><b class="text-black">{{ title }}</b></q-item-label>
      <div>
        <!-- ICON BUTTONS -->
        <q-btn v-if="pending" dense flat icon="check" @click="addChannel" />
        <q-btn v-if="pending" dense flat icon="close"/>
        <q-icon v-if="!pending" name="public" avatar>
          <small>public</small>
        </q-icon>
      </div>
    </q-item-section>
  </q-item>

  <!-- NORMAL CHANNELS -->
  <div class="channel" v-if="visible && channel_type!='invitation'">
    <div class="channel-data-holder">
      <q-item-section v-if="icon" avatar>
        <q-icon :name="icon" />
      </q-item-section>

      <q-item-section class="channel-data">
        <q-item-label><b class="text-black">{{ title }}</b></q-item-label>
        <!--q-icon class="q-ml-md" :name="(channel_type === 'public') ? 'lock' : 'public'" avatar>
          <small>{{channel_type}}</small>
        </q-icon-->
      </q-item-section>

      <q-menu touch-position context-menu>
        <q-list dense style="min-width: 100px">
          <q-item clickable v-close-popup>
            <q-item-section @click="openRenameDialog">Rename channel</q-item-section>
          </q-item>
          <q-item clickable v-close-popup>
            <q-item-section class="negative" @click=leaveChannel()>Leave channel</q-item-section>
          </q-item>
          <q-item clickable v-close-popup>
            <q-item-section class="negative text-bold" @click="$emit('leaveChannel')">Destroy channel</q-item-section>
          </q-item>
        </q-list>
      </q-menu>
      <q-item-section side>
        <q-icon name="keyboard_arrow_down" />
      </q-item-section>
    </div>
    <q-item-label class="conversation__summary" caption>
      {{lastMessageOf}}
    </q-item-label>
  </div>

  <q-dialog v-model="renameDialog" persistent position="top">
    <q-card>
      <q-card-section>
        <div class="text-h6">Rename channel</div>
      </q-card-section>

      <q-card-section class="q-pt-none">
        <q-input v-model="newTitle" label="New title" />
      </q-card-section>

      <q-card-actions align="center">
        <q-btn label="Cancel" color="primary" v-close-popup />
        <q-btn label="Confirm" color="primary" v-close-popup />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { mapActions } from 'vuex'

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
      default: 'public'
    },
    lastMessageOf: {
      type: String,
      default: ''
    }

  },
  data () {
    return {
      visible: true,
      pending: 'pending',
      renameDialog: false,
      newTitle: ''
    }
  },
  methods: {
    addChannel () {
      this.pending = ''
    },
    openRenameDialog () {
      this.renameDialog = true
      console.log('rename dialog opened')
    },
    async leaveChannel () {
      console.log('leaving channel')
      const currentUser = this.$store.state.auth.user
      const currentChannel = this.title
      if (currentUser != null && currentChannel != null) {
        await this.leave({
          channel: currentChannel,
          userId: currentUser.id
        })
      }
    },
    ...mapActions('channels', ['leave'])
  }
})
</script>

<style lang="scss">
.pending {
  background-color: #bdff6c;
  /* animate color loop */
  animation: colorloop 5s ease-in-out infinite;

}
.conversation__summary{
  margin-top: 4px;
}
.negative {
  color: $negative;
}

.warning {
  color: $warning;
}
.channel{
  display: flex;
  flex-direction: column;
  width: 100%;
}
.channel-data-holder{
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}
.channel-data {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  max-width: 200px;
  position: relative;
  left: -1.5rem;
}

@keyframes colorloop {
  0% {
    background-color: #bdff6c;
  }

  50% {
    background-color: #75c018;
  }

  100% {
    background-color: #bdff6c;
  }
}
</style>
