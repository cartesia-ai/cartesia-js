// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';

export class Concurrency extends APIResource {
  /**
   * Returns how many TTS, STT and agent sessions you have open right now, each with
   * the limit it counts against. Readings are shared for up to 10 seconds. For peaks
   * over time, see Get Concurrency History.
   */
  retrieve(options?: RequestOptions): APIPromise<ConcurrencyRetrieveResponse> {
    return this._client.get('/concurrency', options);
  }
}

/**
 * Your concurrency now, with the limit each counter counts against. The requests
 * and WebSockets counters overlap, because work over a WebSocket counts in both.
 * Don't add them together.
 */
export interface ConcurrencyRetrieveResponse {
  /**
   * Inbound, web and outbound agent calls together, as in Get Concurrency History.
   * `limit` is always null, because each direction has its own limit. Null when
   * either direction is null.
   */
  agent_calls: ConcurrencyRetrieveResponse.AgentCalls | null;

  /**
   * Inbound and web agent calls, including calls still connecting, against your
   * inbound call limit. Null when these calls can't be counted, such as when your
   * account has no inbound call limit.
   */
  agent_inbound_calls: ConcurrencyRetrieveResponse.AgentInboundCalls | null;

  /**
   * Outbound agent calls, including calls still connecting, against your outbound
   * call limit. Null when these calls can't be counted, such as when your account
   * has no outbound call limit.
   */
  agent_outbound_calls: ConcurrencyRetrieveResponse.AgentOutboundCalls | null;

  /**
   * When the reading was taken.
   */
  as_of: string;

  /**
   * Concurrent transcription streams, against your STT concurrency limit.
   */
  stt_requests: ConcurrencyRetrieveResponse.STTRequests;

  /**
   * Open STT WebSocket connections.
   */
  stt_websockets: ConcurrencyRetrieveResponse.STTWebsockets;

  /**
   * Concurrent TTS generations, against your TTS concurrency limit.
   */
  tts_requests: ConcurrencyRetrieveResponse.TTSRequests;

  /**
   * Open TTS WebSocket connections, against your TTS WebSocket limit.
   */
  tts_websockets: ConcurrencyRetrieveResponse.TTSWebsockets;
}

export namespace ConcurrencyRetrieveResponse {
  /**
   * Inbound, web and outbound agent calls together, as in Get Concurrency History.
   * `limit` is always null, because each direction has its own limit. Null when
   * either direction is null.
   */
  export interface AgentCalls {
    /**
     * How many are open now.
     */
    active: number;

    /**
     * The limit `active` counts against. Null when no limit applies.
     */
    limit: number | null;
  }

  /**
   * Inbound and web agent calls, including calls still connecting, against your
   * inbound call limit. Null when these calls can't be counted, such as when your
   * account has no inbound call limit.
   */
  export interface AgentInboundCalls {
    /**
     * How many are open now.
     */
    active: number;

    /**
     * The limit `active` counts against. Null when no limit applies.
     */
    limit: number | null;
  }

  /**
   * Outbound agent calls, including calls still connecting, against your outbound
   * call limit. Null when these calls can't be counted, such as when your account
   * has no outbound call limit.
   */
  export interface AgentOutboundCalls {
    /**
     * How many are open now.
     */
    active: number;

    /**
     * The limit `active` counts against. Null when no limit applies.
     */
    limit: number | null;
  }

  /**
   * Concurrent transcription streams, against your STT concurrency limit.
   */
  export interface STTRequests {
    /**
     * How many are open now.
     */
    active: number;

    /**
     * The limit `active` counts against. Null when no limit applies.
     */
    limit: number | null;
  }

  /**
   * Open STT WebSocket connections.
   */
  export interface STTWebsockets {
    /**
     * How many are open now.
     */
    active: number;

    /**
     * The limit `active` counts against. Null when no limit applies.
     */
    limit: number | null;
  }

  /**
   * Concurrent TTS generations, against your TTS concurrency limit.
   */
  export interface TTSRequests {
    /**
     * How many are open now.
     */
    active: number;

    /**
     * The limit `active` counts against. Null when no limit applies.
     */
    limit: number | null;
  }

  /**
   * Open TTS WebSocket connections, against your TTS WebSocket limit.
   */
  export interface TTSWebsockets {
    /**
     * How many are open now.
     */
    active: number;

    /**
     * The limit `active` counts against. Null when no limit applies.
     */
    limit: number | null;
  }
}

export declare namespace Concurrency {
  export { type ConcurrencyRetrieveResponse as ConcurrencyRetrieveResponse };
}
