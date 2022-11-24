import { ActionTree } from 'vuex'
import { StateInterface } from '../index'
import { ChannelsStateInterface } from './state'
import { channelService } from 'src/services'
import { RawMessage } from 'src/contracts'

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
  async leave ({ getters, commit }, channel: string | null) {
    const leaving: string[] = channel !== null ? [channel] : getters.joinedChannels

    leaving.forEach((c) => {
      channelService.leave(c)
      commit('CLEAR_CHANNEL', c)
    })
  },
  async addMessage ({ commit }, { channel, message }: { channel: string, message: RawMessage }) {
    console.log('add message:', channel, message)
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
  async createChannel ({ commit }, { name, userId }: { name: string, userId: number }) {
    try {
      commit('LOADING_START')
      console.log('createChannel:', name, userId)
      await channelService.create(name, userId)
      commit('CHANNEL_CREATED', { name })
    } catch (err) {
      commit('LOADING_ERROR', err)
      throw err
    }
  }
}

export default actions
