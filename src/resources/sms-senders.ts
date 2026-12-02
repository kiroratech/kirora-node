import type { WithResponse } from '../core/client.js';
import {
  Resource,
  path,
  type CallOptions,
  type QueryOf,
  type Schemas,
} from './resource.js';

/** A number, short code, Messaging Service or sender ID an SMS can name in `senderId`. */
export type SmsSender = Schemas['SmsSender'];
/** Senders grouped under one name, which an SMS can name in `senderId` like a sender. */
export type SmsSenderGroup = Schemas['SmsSenderGroup'];

export type SmsSendersListQuery = QueryOf<'listSmsSenders'>;

export class SmsSenders extends Resource {
  /**
   * Lists the senders an SMS can name in `senderId`, leaving out hidden ones (pass
   * `hidden: true` for only those). Resolves with them all at once, not a page.
   */
  list(
    query: SmsSendersListQuery = {},
    options: CallOptions = {},
  ): Promise<WithResponse<SmsSender[]>> {
    return this.unwrap('GET', '/v1/sms-senders', options, { query });
  }

  /** Returns one sender. */
  get(senderId: string, options: CallOptions = {}): Promise<WithResponse<SmsSender>> {
    return this.unwrap('GET', path`/v1/sms-senders/${senderId}`, options);
  }

  /** Lists the sender groups. Resolves with them all at once, not a page. */
  listGroups(options: CallOptions = {}): Promise<WithResponse<SmsSenderGroup[]>> {
    return this.unwrap('GET', '/v1/sms-sender-groups', options);
  }

  /** Returns one sender group. */
  getGroup(
    groupId: string,
    options: CallOptions = {},
  ): Promise<WithResponse<SmsSenderGroup>> {
    return this.unwrap('GET', path`/v1/sms-sender-groups/${groupId}`, options);
  }
}
