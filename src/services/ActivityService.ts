import { User } from 'src/contracts'
import { authManager } from '.'
import { BootParams, SocketManager } from './SocketManager'

let localStore = null as any

class ActivitySocketManager extends SocketManager {
  public subscribe ({ store }: BootParams): void {
    localStore = store

    this.socket.on('user:list', (onlineUsers: User[]) => {
      console.log('Online users list', onlineUsers)
      if (localStore) {
        localStore.commit('channels/SET_ONLINE_USERS', onlineUsers)
      }
    })

    this.socket.on('user:online', (user: User) => {
      console.log('User is online', user)
      if (localStore) {
        localStore.commit('channels/ADD_ONLINE_USER', user)
      }
    })

    this.socket.on('user:offline', (user: User) => {
      console.log('User is offline', user)
      if (localStore) {
        localStore.commit('channels/REMOVE_ONLINE_USER', user)
        this.changeStatus(user, 'offline')
      }
    })

    this.socket.on('status', (user: User, status: string) => {
      console.log('User status changed', user, status)
      if (localStore) {
        localStore.commit('channels/CHANGE_STATUS', { user, status })
      }
    })

    this.socket.on('mentions', (user: User, mentions: string) => {
      console.log('User mentions changed', user, mentions)
      if (localStore) {
        localStore.commit('channels/CHANGE_MODIFY_SETTINGS', { user, mentions })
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

  changeStatus (user: User, status: string) {
    return this.emitAsync('status', user, status)
  }

  changeMentionSettings (user: User, mentions: string) {
    return this.emitAsync('mentions', user, mentions)
  }
}

export default new ActivitySocketManager('/')
