import { RawMessage, SerializedMessage } from 'src/contracts'
import { BootParams, SocketManager } from './SocketManager'
import { api } from 'src/boot/axios'

// creating instance of this class automatically connects to given socket.io namespace
// subscribe is called with boot params, so you can use it to dispatch actions for socket events
// you have access to socket.io socket using this.socket
class ChannelSocketManager extends SocketManager {
  public subscribe ({ store }: BootParams): void {
    const channel = this.namespace.split('/').pop() as string

    this.socket.on('message', (message: SerializedMessage) => {
      store.commit('channels/NEW_MESSAGE', { channel, message })
      console.log('ChannelSocketManager new message', message)
    })
  }

  public addMessage (message: RawMessage): Promise<SerializedMessage> {
    return this.emitAsync('addMessage', message)
  }

  public loadMessages (): Promise<SerializedMessage[]> {
    return this.emitAsync('loadMessages')
  }

  public loadUsersInChannel (): Promise<SerializedMessage[]> {
    console.log('ChannelService.ts loadChannelUsers')
    return this.emitAsync('loadUsersInChannel')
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

    console.log('loading more messages with body:', body)

    /* send request */
    return this.emitAsync('loadMoreMessages', body)
  }
}

class ChannelService {
  private channels: Map<string, ChannelSocketManager> = new Map()

  public join (name: string): ChannelSocketManager {
    if (this.channels.has(name)) {
      throw new Error(`User is already joined in channel "${name}"`)
    }

    // connect to given channel namespace
    const channel = new ChannelSocketManager(`/channels/${name}`)
    this.channels.set(name, channel)
    return channel
  }

  public leave (name: string): boolean {
    const channel = this.channels.get(name)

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

  async create (name: string, userId: number): Promise<SerializedMessage> {
    const response = await api.post('create', { name, userId })
    const data = response.data

    if (response.status === 200) {
      /* inform all users that a new channel has been created */
      return data
    } else {
      throw new Error(data)
    }
  }
}

export default new ChannelService()
