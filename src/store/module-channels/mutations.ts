import { SerializedMessage, User } from 'src/contracts'
import { MutationTree } from 'vuex'
import { ChannelsStateInterface } from './state'

const mutation: MutationTree<ChannelsStateInterface> = {
  LOADING_START (state) {
    state.loading = true
    state.error = null
  },
  LOADING_SUCCESS (state, { channel, messages, users }: { channel: string, messages: SerializedMessage[], users: Array<object> }) {
    state.loading = false
    state.messages[channel] = messages
    state.users[channel] = users
    console.log('USERS: ', users)
    console.log('STATE USERS: ', state.users)
  },
  LOADING_ERROR (state, error) {
    state.loading = false
    state.error = error
  },
  CLEAR_CHANNEL (state, channel) {
    state.active = null
    delete state.messages[channel]
  },
  SET_ACTIVE (state, channel: string) {
    state.active = channel
  },
  NEW_MESSAGE (state, { channel, message }: { channel: string, message: SerializedMessage }) {
    /* check if message contains @username */
    console.log('NEW_MESSAGE: ', message)
    const currentUser = JSON.parse(localStorage.getItem('user') || '{}')
    if (message.content.includes('@' + currentUser.nickname)) {
      message.mentioned = true
      console.log('MENTIONED!')
    }
    state.messages[channel].push(message)
  },
  NEW_PARTIAL_MESSAGE (state, { channel, message, user }: { channel: string, message: SerializedMessage, user: string }) {
    state.partialMessages[channel] = state.partialMessages[channel] || []
    state.partialMessages[channel].push(message)
  },

  LOAD_MORE_MESSAGES (state, { channel, messages }: { channel: string, messages: SerializedMessage[] }) {
    state.loading = false

    console.log('LOAD_MORE_MESSAGES OLD', state.messages[channel])
    if (messages.length > 0) {
      state.messages[channel] = messages.reverse().concat(state.messages[channel])
      console.log('LOAD_MORE_MESSAGES NEW', state.messages[channel])
    }
  },
  CHANNEL_START (state) {
    state.loading = true
    state.error = null
  },
  CHANNEL_ERROR (state, error) {
    state.loading = false
    state.error = error
  },
  ADD_INVITATIONS (state, invitations: string[]) {
    state.invitations = invitations
    console.log('ADD_INVITATIONS: ', invitations)
    /* use default state */
  },
  ADD_INVITATION_SINGLE (state, channel: string) {
    state.invitations.push(channel)
  },
  ACCEPTED_INVITATION (state, { channel, users }: { channel: string, users: Array<object> }) {
    state.users[channel] = users
    state.invitations = state.invitations.filter((c) => c !== channel)
  },
  REJECTED_INVITATION (state, channel: string) {
    state.invitations = state.invitations.filter((c) => c !== channel)
  },
  SET_NOTIFICATION (state, { userName, message, channel }: { userName: string; message: string; channel: string }
  ) {
    state.notification.userName = userName
    state.notification.message = message
    state.notification.channel = channel
  },

  SET_ONLINE_USERS (state, { channel, users }: { channel: string, users: Array<User> }) {
    console.log('SET_ONLINE_USERS: ', users)
    state.users[channel] = users
  },

  ADD_ONLINE_USER (state, { channel, user }: { channel: string, user: User }) {
    console.log('ADD_ONLINE_USER: ', user)
    state.users[channel].push(user)
  },

  REMOVE_ONLINE_USER (state, { channel, user }: { channel: string, user: User }) {
    console.log('REMOVE_ONLINE_USER: ', user)
    state.users[channel] = state.users[channel].filter((u: User) => u.id !== user.id)
  },

  CHANGE_STATUS (state, { user, status }: { user: User, status: string }) {
    // change status of user in all channels
    for (const channel in state.users) {
      if (state.users[channel] === undefined) continue

      const index = state.users[channel].findIndex((u: User) => u.id === user.id)
      if (index !== -1) {
        state.users[channel][index].status = status
      }
    }
  },

  CHANGE_MENTION_SETTINGS (state, { user, mentions }: { user: User, mentions: string }) {
    for (const channel in state.users) {
      if (state.users[channel] === undefined) continue

      const index = state.users[channel].findIndex((u: User) => u.id === user.id)
      if (index !== -1) {
        state.users[channel][index].mentions = mentions
      }
    }
  }

}

export default mutation
