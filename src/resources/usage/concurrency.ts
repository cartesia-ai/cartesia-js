// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';

export class Concurrency extends APIResource {
  /**
   * Returns your peak concurrency in five-minute buckets.
   */
  retrieve(
    query: ConcurrencyRetrieveParams,
    options?: RequestOptions,
  ): APIPromise<ConcurrencyRetrieveResponse> {
    return this._client.get('/usage/concurrency', { query, ...options });
  }
}

export interface ConcurrencyRetrieveResponse {
  /**
   * Buckets in chronological order. Buckets with no recorded concurrency are left
   * out, not returned as zeros.
   */
  data: Array<ConcurrencyRetrieveResponse.Data>;
}

export namespace ConcurrencyRetrieveResponse {
  /**
   * The highest concurrency seen in one five-minute bucket. The requests and
   * WebSockets counters overlap, because work over a WebSocket counts in both. Don't
   * add them together.
   */
  export interface Data {
    /**
     * Concurrent agent calls, inbound, web and outbound together.
     */
    agent_calls: number;

    /**
     * End of the five-minute bucket.
     */
    end_ts: string;

    /**
     * Start of the five-minute bucket.
     */
    start_ts: string;

    /**
     * Concurrent transcription streams. Counts toward your STT concurrency limit.
     */
    stt_requests: number;

    /**
     * Open STT WebSocket connections.
     */
    stt_websockets: number;

    /**
     * Concurrent TTS generations. Counts toward your TTS concurrency limit.
     */
    tts_requests: number;

    /**
     * Open TTS WebSocket connections. Counts toward your TTS WebSocket limit.
     */
    tts_websockets: number;
  }
}

export interface ConcurrencyRetrieveParams {
  /**
   * End of the time window, as an RFC 3339 datetime (with timezone). Buckets that
   * start before this time are returned. Must be after `start_ts`, and `start_ts` to
   * `end_ts` cannot span more than 31 days.
   */
  end_ts: string;

  /**
   * Start of the time window, as an RFC 3339 datetime (with timezone). Buckets that
   * start at or after this time are returned. History is kept for 31 days, so
   * buckets older than that aren't returned.
   */
  start_ts: string;
}

export declare namespace Concurrency {
  export {
    type ConcurrencyRetrieveResponse as ConcurrencyRetrieveResponse,
    type ConcurrencyRetrieveParams as ConcurrencyRetrieveParams,
  };
}
