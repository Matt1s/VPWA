import { GetterTree } from 'vuex'
import { StateInterface } from '../index'
import { ChannelsStateInterface } from './state'

const getters: GetterTree<ChannelsStateInterface, StateInterface> = {
  joinedChannels (context) {
    console.log('JOINED CHANNELS: ', context)
    return Object.keys(context.messages)
  },
  currentMessages (context) {
    return context.active !== null ? context.messages[context.active] : []
  },
  invitations (context) {
    console.log('INVITATIONS: ', context)
    return context.invitations
  },
  lastMessageOf (context) {
    return (channel: string) => {
      const messages = context.messages[channel]
      return messages.length > 0 ? messages[messages.length - 1] : null
    }
  },
  getState (context) {
    return context
  },
  partialMessages (context) {
    return context.partialMessages
  }
}

export default getters
