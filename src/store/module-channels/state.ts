import { SerializedMessage } from 'src/contracts'

export interface ChannelsStateInterface {
  loading: boolean,
  error: Error | null,
  messages: { [channel: string]: SerializedMessage[] },
  users: { [channel: string]: Array<any> },
  invitations: string[],
  channels: string[],
  active: string | null
  notification: { userName: string; message: string; channel: string };
}

function state (): ChannelsStateInterface {
  return {
    loading: false,
    error: null,
    messages: {},
    users: {},
    invitations: [],
    channels: [],
    active: null,
    notification: { userName: '', message: '', channel: '' }
  }
}

export default state
