import type { WithResponse } from '../core/client.js';
import { Resource, path, type CallOptions, type Schemas } from './resource.js';

/** A workspace's account with an SMS provider, which its senders send through. */
export type SmsConnection = Schemas['SmsConnection'];

export class SmsConnections extends Resource {
  /** Lists the SMS connections. Resolves with them all at once, not a page. */
  list(options: CallOptions = {}): Promise<WithResponse<SmsConnection[]>> {
    return this.unwrap('GET', '/v1/sms-connections', options);
  }

  /** Returns one SMS connection. */
  get(
    connectionId: string,
    options: CallOptions = {},
  ): Promise<WithResponse<SmsConnection>> {
    return this.unwrap('GET', path`/v1/sms-connections/${connectionId}`, options);
  }
}
