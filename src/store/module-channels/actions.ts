import { ActionTree } from 'vuex'
import { StateInterface } from '../index'
import { ChannelsStateInterface } from './state'
import { activityService, channelService, invitationService } from 'src/services'
import { RawMessage, User } from 'src/contracts'

const actions: ActionTree<ChannelsStateInterface, StateInterface> = {
  async join ({ commit }, channel: string) {
    try {
      commit('LOADING_START')
      const messages = await channelService.join(channel).loadMessages()
      const users = await channelService.in(channel)?.loadUsersInChannel()
      console.log('USERS: ', users)
      console.log('joining channel', channel)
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
    const channels = await channelService.listChannels()
    console.log('CHANNELS: ', channels)
    return channels
  },

  async addInvitations ({ commit }, invitations: string[]) {
    console.log('addInvitation: ', invitations)
    commit('ADD_INVITATION', invitations)
  },

  async leave ({ getters, commit }, body: {channel: string, userId: number}) {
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

  async create ({ commit }, { name, userId, isPrivate }: { name: string; userId: number; isPrivate: boolean }) {
    const newChannel = await channelService.starting('temporal_channel').addChannel(name, userId, isPrivate)

    await channelService.leave('temporal_channel')
    return newChannel
  },

  async invite ({ commit }, { channelName, username }: { channelName: string; username: string }) {
    console.log('invite:', channelName, username)
    await invitationService.inviteUser(channelName, username)
  },

  async acceptInvitation ({ commit }, { channelName, userId }: { channelName: string; userId: number }) {
    console.log('acceptInvitation:', channelName, userId)
    await channelService.in(channelName)?.acceptInvitation(channelName, userId)
    const users = await channelService.in(channelName)?.loadUsersInChannel()
    commit('ACCEPTED_INVITATION', { channel: channelName, users })
  },

  async rejectInvitation ({ commit }, { channelName, userId }: { channelName: string; userId: number }) {
    console.log('rejectInvitation:', channelName, userId)
    await invitationService.rejectInvitation(channelName, userId)
    await channelService.leave('temporal_channel')
    commit('REJECTED_INVITATION', channelName)
  },
  async changeStatus ({ commit }, { owner, status }: { owner: number, status: string }) {
    console.info('owner: ', owner)
    const user = await channelService.starting('temporal_channel').changeStatus(owner, status)
    await channelService.leave('temporal_channel')
  },

  async changeMentionSettings ({ commit }, { owner, mentions }: { owner: number, mentions: string }) {
    const user = await channelService.starting('temporal_channel').changeMentionSettings(owner, mentions)
    await channelService.leave('temporal_channel')
  },

  async modifySettings ({ commit }, { user, status }: { user: User, status: string }) {
    await activityService.modifySettings(user, status)
    commit('CHANGE_STATUS', { user, status })
  },

  async partialMessage ({ commit }, { channel, message, user }: { channel: string, message: RawMessage, user: User }) {
    await channelService.in(channel)?.sendPartialMessage(channel, message, user)
    commit('NEW_PARTIAL_MESSAGE', { channel, message, user })
  }

}
export default actions
