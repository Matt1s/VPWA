import { SerializedMessage } from 'src/contracts'

export interface ChannelsStateInterface {
  loading: boolean,
  error: Error | null,
  messages: { [channel: string]: SerializedMessage[] },
  users: { [channel: string]: Array<any> },
  invitations: string[],
  channels: string[],
  partialMessages: { [channel: string]: SerializedMessage[] },
  status: string | null,
  notification: { userName: string; message: string; channel: string },
  mentions: string | null
}

function state (): ChannelsStateInterface {
  return {
    loading: false,
    error: null,
    messages: {},
    users: {},
    invitations: [],
    channels: [],
    partialMessages: {},
    status: null,
    notification: { userName: '', message: '', channel: '' },
    mentions: null
  }
}

export default state
