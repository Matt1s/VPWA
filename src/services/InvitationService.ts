import { User, SerializedMessage } from 'src/contracts'
import { authManager } from '.'
import { BootParams, SocketManager } from './SocketManager'

let localStore = null as any

class ActivitySocketManager extends SocketManager {
  public subscribe ({ store }: BootParams): void {
    localStore = store
    this.socket.on('user:list', (onlineUsers: User[]) => {
      console.log('Online users list', onlineUsers)
    })
    this.socket.on('invitation:new', (channel: string, username: string) => {
      console.log('Invitation received', channel, username)
      // username is the one who is currently logged in
      if (username === store.state.auth.user?.nickname) {
        localStore.commit('channels/ADD_INVITATION_SINGLE', channel)
      }
    })
    authManager.onChange((token) => {
      if (token) {
        this.socket.connect()
      } else {
        this.socket.disconnect()
      }
    })
  }

  public inviteUser (channel: string, username: string): Promise<SerializedMessage> {
    console.log('ChannelService.ts inviteUser:', channel, username)
    const body = {
      channel,
      username
    }

    return this.emitAsync('inviteUser', body)
  }

  public rejectInvitation (channel: string, userId: number): Promise<SerializedMessage> {
    console.log('ChannelService.ts rejectInvitation:', channel, userId)
    const body = {
      channel,
      userId
    }
    return this.emitAsync('rejectInvitation', body)
  }
}

export default new ActivitySocketManager('/invitations')
