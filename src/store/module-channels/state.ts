import { SerializedMessage } from 'src/contracts'

export interface ChannelsStateInterface {
  loading: boolean,
  error: Error | null,
  messages: { [channel: string]: SerializedMessage[] },
  users: { [channel: string]: Array<any> },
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
    channels: [],
    active: null,
    notification: { userName: '', message: '', channel: '' }
  }
}

export default state
