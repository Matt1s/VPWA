import { User } from 'src/contracts'
import { authManager } from '.'
import { BootParams, SocketManager } from './SocketManager'

let localStore = null as any

class ActivitySocketManager extends SocketManager {
  public subscribe ({ store }: BootParams): void {

    localStore = store;

    // check for status in local storage
    if (store.state.auth.user) {
      const status = localStorage.getItem('status')
      if (!status) {
        localStorage.setItem('status', 'online')
        this.changeStatus(store.state.auth.user, 'online')
      }
    }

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
    return this.emitAsync('user:status', user, status)
  }

  changeMentionSettings (user: User, mentions: string) {
    return this.emitAsync('user:mentions', user, mentions)
  }
}

export default new ActivitySocketManager('/')
