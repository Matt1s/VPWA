import { RawMessage, SerializedMessage } from 'src/contracts'
import { BootParams, SocketManager } from './SocketManager'

// creating instance of this class automatically connects to given socket.io namespace
// subscribe is called with boot params, so you can use it to dispatch actions for socket events
// you have access to socket.io socket using this.socket

let localStore = null as any

class ChannelSocketManager extends SocketManager {
  public subscribe ({ store }: BootParams): void {
    const channel = this.namespace.split('/').pop() as string

    localStore = store

    this.socket.on('message', (message: SerializedMessage) => {
      store.commit('channels/NEW_MESSAGE', { channel, message })
      store.commit('channels/SET_NOTIFICATION', {
        userName: message.author.nickname,
        message: message.content.substring(0, 20),
        channel
      })
      console.log('ChannelSocketManager new message', message)
    })
  }

  public addMessage (message: RawMessage): Promise<SerializedMessage> {
    return this.emitAsync('addMessage', message)
  }

  public addChannel (name: string, userId: number, isPrivate: boolean): Promise<SerializedMessage> {
    console.log('ChannelService.ts addChannel:', name, userId)
    const body = {
      name,
      userId,
      isPrivate
    }
    return this.emitAsync('create', body)
  }

  public leaveChannel (channel: string, userId: number): Promise<SerializedMessage> {
    console.log('ChannelService.ts leaveChannel:', channel, userId)
    const body = {
      channel,
      userId
    }
    return this.emitAsync('leave', body)
  }

  public loadMessages (): Promise<SerializedMessage[]> {
    return this.emitAsync('loadMessages')
  }

  public inviteUser (channel: string, username: string): Promise<SerializedMessage> {
    console.log('ChannelService.ts inviteUser:', channel, username)
    const body = {
      channel,
      username
    }
    return this.emitAsync('inviteUser', body)
  }

  public loadUsersInChannel (): Promise<SerializedMessage[]> {
    console.log('ChannelService.ts loadChannelUsers')
    return this.emitAsync('loadUsersInChannel')
  }

  public loadChannels (userId: number): Promise<object[]> {
    console.log('ChannelService.ts loadChannels')
    return this.emitAsync('loadChannelsForUser', userId)
  }

  public getInvitations (userId: number): Promise<string[]> {
    console.log('ChannelService.ts getInvitations')

    return this.emitAsync('getInvitations', userId)
  }

  public acceptInvitation (channel: string, userId: number): Promise<SerializedMessage> {
    console.log('ChannelService.ts acceptInvitation:', channel, userId)
    const body = {
      channel,
      userId
    }
    return this.emitAsync('acceptInvitation', body)
  }

  public rejectInvitation (channel: string, userId: number): Promise<SerializedMessage> {
    console.log('ChannelService.ts rejectInvitation:', channel, userId)
    const body = {
      channel,
      userId
    }
    return this.emitAsync('rejectInvitation', body)
  }

  public loadMoreMessages (channel: string, message: RawMessage): Promise<SerializedMessage[]> {
    console.log(message)
    console.log('ChannelService loadMoreMessages')

    const plainMessage = JSON.parse(JSON.stringify(message))
    const id = plainMessage.id
    /* create body data */
    const body = {
      channel,
      id
    }

    /* send request */
    return this.emitAsync('loadMoreMessages', body)
  }

  public changeStatus (owner: number, status: string) {
    console.log(owner)
    return this.emitAsync('changeStatus', owner, status)
  }

  public changeMentionSettings (owner: number, mentions: string) {
    return this.emitAsync('changeMentionSettings', owner, mentions)
  }
}

class ChannelService {
  modifySettings (owner: number, status: string) {
    console.log('ChannelService.ts modifySettings:', owner, status)
    const channel = this.channels.get('general')
    if (channel) {
      channel.changeStatus(owner, status)
    }
  }

  private channels: Map<string, ChannelSocketManager> = new Map()

  public join (name: string): ChannelSocketManager {
    if (this.channels.has(name)) {
      throw new Error(`User is already joined in channel "${name}"`)
    }

    // connect to given channel namespace
    const channel = new ChannelSocketManager(`/channels/${name}`)
    this.channels.set(name, channel)
    console.log('this.channels v join: ', this.channels)
    return channel
  }

  public leave (name: string): boolean {
    const channel = this.channels.get(name)

    console.log('ChannelService.ts leave:', name, channel)
    if (!channel) {
      return false
    }

    // disconnect namespace and remove references to socket
    channel.destroy()
    return this.channels.delete(name)
  }

  public in (name: string): ChannelSocketManager | undefined {
    return this.channels.get(name)
  }

  public inviteUser (channel: string, username: string): Promise<SerializedMessage> {
    const channelSocket = this.channels.get(channel)
    if (!channelSocket) {
      throw new Error(`User is not joined in channel "${channel}"`)
    } else {
      console.log('ChannelService.ts inviteUser:', channel, username)
      return channelSocket.inviteUser(channel, username)
    }
  }

  public socketManager (): ChannelSocketManager {
    return new ChannelSocketManager('/channels')
  }

  public starting (name: string): ChannelSocketManager {
    const channel = new ChannelSocketManager(`/channels/${name}`)
    this.channels.set(name, channel)
    return channel
  }

  public addChannel (name: string): ChannelSocketManager {
    /* new socket manager */
    const channel = new ChannelSocketManager(`/channels/${name}`)
    this.channels.set(name, channel)
    return channel
  }

  public listChannels (): string[] {
    return Array.from(this.channels.keys())
  }

  public addInvitations (channels : string[]): void {
    // localStore._mutations.channels.ADD_INVITATIONS(channels)
    localStore.commit('channels/ADD_INVITATIONS', channels)
  }
}

export default new ChannelService()
