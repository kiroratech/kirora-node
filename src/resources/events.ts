import type { WithResponse } from '../core/client.js';
import {
  Resource,
  path,
  type CallOptions,
  type IdempotentCallOptions,
  type Schemas,
} from './resource.js';

// Not `Event`, which would shadow the global.
/** An event as Kirora stored it: `accepted`, with its contact, or `rejected`, with why. */
export type EventRecord = Schemas['Event'];
export type TrackedEvent = Schemas['TrackedEvent'];
export type TrackEventsBatchResult = Schemas['TrackEventsBatchResult'];

export type TrackEventParams = Schemas['TrackEventInput'];
export type TrackEventsBatchParams = Schemas['TrackEventsBatchInput'];

export class Events extends Resource {
  /**
   * Records an event against a contact, which must already exist. Pass an
   * `idempotencyKey` derived from your own event id, or a retry of yours can record it
   * twice. A workspace tracks at most 1,000 distinct names, so keep ids in `properties`.
   */
  track(
    body: TrackEventParams,
    options: IdempotentCallOptions = {},
  ): Promise<WithResponse<TrackedEvent>> {
    return this.unwrap('POST', '/v1/events/track', options, { body });
  }

  /**
   * Tracks up to 100 events, each as `track()` would. One refused doesn't stop the rest:
   * each entry of `results`, in the order sent, has the event or an `error`. Give each
   * entry an `idempotencyKey` so your own retries replay it rather than record it twice.
   */
  trackBatch(
    body: TrackEventsBatchParams,
    options: CallOptions = {},
  ): Promise<WithResponse<TrackEventsBatchResult>> {
    return this.unwrap('POST', '/v1/events/batch', options, {
      body,
    });
  }

  /**
   * Returns one event, by the `id` `track()` gave it or the id of an event entry in a
   * contact's timeline. An accepted event is found until its `expiresAt`, a rejected one
   * for 30 days.
   */
  get(eventId: string, options: CallOptions = {}): Promise<WithResponse<EventRecord>> {
    return this.unwrap('GET', path`/v1/events/${eventId}`, options);
  }
}
