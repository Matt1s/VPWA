import { ActionTree } from 'vuex'
import { StateInterface } from '../index'
import { ChannelsStateInterface } from './state'
import { channelService } from 'src/services'
import { RawMessage, SerializedMessage } from 'src/contracts'

const actions: ActionTree<ChannelsStateInterface, StateInterface> = {
  async join ({ commit }, channel: string) {
    try {
      commit('LOADING_START')
      const messages = await channelService.join(channel).loadMessages()
      const users = await channelService.in(channel)?.loadUsersInChannel()
      commit('LOADING_SUCCESS', { channel, messages, users })
    } catch (err) {
      commit('LOADING_ERROR', err)
      throw err
    }
  },

  async joinAll ({ commit, dispatch }, userId: number) {
    const channels = await channelService.socketManager().loadChannels(userId)
    channels.forEach((channel: any) => {
      dispatch('join', channel.name)
    })
  },

  async listChannels ({ commit }, userId: number) {
    const channels = await channelService.listChannels(userId)
    console.log('CHANNELS: ', channels)
    return channels
  },

  async leave ({ getters, commit }, body: { channel: string, userId: number }) {
    if (body !== null) {
      const leaving: string[] = body.channel !== null ? [body.channel] : getters.joinedChannels

      console.log('LEAVING CHANNELS: ', body.channel, body.userId, leaving)
      await channelService.in(body.channel)?.leaveChannel(body.channel, body.userId)

      leaving.forEach((c) => {
        channelService.leave(c)
        commit('CLEAR_CHANNEL', c)
      })
    }
  },
  async addMessage ({ commit }, { channel, message }: { channel: string, message: RawMessage }) {
    console.log('add messaeeege:', channel, message)
    const newMessage = await channelService.in(channel)?.addMessage(message)
    commit('NEW_MESSAGE', { channel, message: newMessage })
  },
  async loadMoreMessages ({ commit }, { channel, message }: { channel: string, message: RawMessage }) {
    try {
      commit('LOADING_START')
      const messages = await channelService.in(channel)?.loadMoreMessages(channel, message)
      commit('LOAD_MORE_MESSAGES', { channel, messages })
    } catch (err) {
      commit('LOADING_ERROR', err)
      throw err
    }
  },

  async create ({ commit }, { name, userId }: { name: string; userId: number; }) {
    const newChannel = await channelService.starting('temporal_channel').addChannel(name, userId)

    await channelService.leave('temporal_channel')
    return newChannel
  },

  async changeStatus ({ commit }, { owner, status }: { owner: number, status: string }) {
    console.info('status: ', status)
    const user = await channelService.starting('temporal_channel').changeStatus(owner, status)
    await channelService.leave('temporal_channel')
  },

  async changeMentionSettings ({ commit }, { owner, mentions }: { owner: number, mentions: string }) {
    const user = await channelService.starting('temporal_channel').changeMentionSettings(owner, mentions)
    await channelService.leave('temporal_channel')
  }
}
export default actions
