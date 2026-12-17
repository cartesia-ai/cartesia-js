// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as STTAPI from '../stt';
import { AutoFinalizeWS, type AutoFinalizeWSClientOptions, type AutoFinalizeWSParameters } from './ws';

export class AutoFinalize extends APIResource {
  /**
   * Realtime Speech-to-Text with user turn detection.
   *
   * This is the recommended STT method for building voice agents.
   *
   * Usage:
   *   - Send audio in chunks (e.g. 100 ms) using `ws.sendRaw()`
   *   - Send JSON commands using `ws.send()`
   *   - See [examples](https://github.com/cartesia-ai/cartesia-js/tree/main/examples) for reference
   *
   * Supports:
   *   - Streaming transcription
   *   - Native turn detection (`turn.start`, `turn.update`, `turn.end`)
   *   - Eager end-of-turn prediction (`turn.eager_end`, `turn.resume`)
   *   - Long-lived connections that reuse a live network connection for low latency
   *
   * See also:
   *   - [API Reference](https://docs.cartesia.ai/api-reference/stt/turns/websocket)
   *   - [Turn Events](https://docs.cartesia.ai/use-the-api/stt/turns/turns)
   *   - [Common Pitfalls](https://docs.cartesia.ai/use-the-api/stt/common-pitfalls)
   *   - [Concurrency Limits and Timeouts](https://docs.cartesia.ai/use-the-api/concurrency-limits-and-timeouts)
   */
  websocket(
    parameters: AutoFinalizeWSParameters,
    options?: AutoFinalizeWSClientOptions | null | undefined,
  ): AutoFinalizeWS {
    return new AutoFinalizeWS(this._client, parameters, options);
  }
}

/**
 * Fires once when the WebSocket connection is established. You do not need to wait
 * for this event before sending audio.
 */
export interface STTAutoFinalizeConnected {
  /**
   * Unique identifier for this connection.
   */
  request_id: string;

  /**
   * Event type identifier.
   */
  type: 'connected';
}

/**
 * Models that support realtime speech-to-text (auto finalize). This mode detects
 * when the user is speaking and emits turn events. See
 * [the docs](https://docs.cartesia.ai/build-with-cartesia/stt-models/latest) for
 * all options.
 */
export type STTAutoFinalizeModel = 'ink-2' | 'ink-preview' | (string & {});

/**
 * [PREVIEW] Fires when the model predicts that the user might be done speaking.
 */
export interface STTAutoFinalizeTurnEagerEnd {
  /**
   * Unique identifier for this connection. Does not change between turns.
   */
  request_id: string;

  /**
   * Cumulative text for the current turn.
   */
  transcript: string;

  /**
   * Event type identifier.
   */
  type: 'turn.eager_end';

  /**
   * Languages detected in this turn so far
   */
  languages?: Array<STTAPI.STTLanguageConfidence>;

  /**
   * Identifies the turn this event belongs to. Unique within this connection and the
   * same on every event in the turn.
   */
  turn_id?: string;

  /**
   * Words transcribed so far in this turn, with timings
   */
  words?: Array<STTAPI.STTWord>;
}

/**
 * Marks the end of a user turn.
 */
export interface STTAutoFinalizeTurnEnd {
  /**
   * Unique identifier for this connection. Does not change between turns.
   */
  request_id: string;

  /**
   * Definitive transcript for the completed turn.
   */
  transcript: string;

  /**
   * Event type identifier.
   */
  type: 'turn.end';

  /**
   * Languages detected in the completed turn
   */
  languages?: Array<STTAPI.STTLanguageConfidence>;

  /**
   * Identifies the turn this event belongs to. Unique within this connection and the
   * same on every event in the turn.
   */
  turn_id?: string;

  /**
   * Words in the completed turn, with timings
   */
  words?: Array<STTAPI.STTWord>;
}

/**
 * [PREVIEW] Fires after `turn.eager_end` if the user turn has not actually ended.
 */
export interface STTAutoFinalizeTurnResume {
  /**
   * Unique identifier for this connection. Does not change between turns.
   */
  request_id: string;

  /**
   * Event type identifier.
   */
  type: 'turn.resume';

  /**
   * Identifies the turn this event belongs to. Unique within this connection and the
   * same on every event in the turn.
   */
  turn_id?: string;
}

/**
 * Marks the start of a user turn. Fires quickly after the user begins speaking.
 * This event can be used to interrupt your agent to avoid talking over the user.
 */
export interface STTAutoFinalizeTurnStart {
  /**
   * Unique identifier for this connection. Does not change between turns.
   */
  request_id: string;

  /**
   * Event type identifier.
   */
  type: 'turn.start';

  /**
   * Identifies the turn this event belongs to. Unique within this connection and the
   * same on every event in the turn.
   */
  turn_id?: string;
}

/**
 * Fires repeatedly as the model transcribes the current user turn.
 */
export interface STTAutoFinalizeTurnUpdate {
  /**
   * Unique identifier for this connection. Does not change between turns.
   */
  request_id: string;

  /**
   * Cumulative text for the current turn, i.e. the full text transcribed so far in
   * this turn, not a delta.
   */
  transcript: string;

  /**
   * Event type identifier.
   */
  type: 'turn.update';

  /**
   * Identifies the turn this event belongs to. Unique within this connection and the
   * same on every event in the turn.
   */
  turn_id?: string;

  /**
   * Words transcribed so far in this turn, with timings. Cumulative like
   * `transcript`.
   */
  words?: Array<STTAPI.STTWord>;
}

/**
 * Text messages sent from the client to the server. Audio data is sent as raw
 * binary messages rather than text messages.
 */
export type STTAutoFinalizeWebsocketRequest =
  | STTAutoFinalizeWebsocketRequest.STTAutoFinalizeCloseCommand
  | STTAutoFinalizeWebsocketRequest.STTAutoFinalizeConfigCommand;

export namespace STTAutoFinalizeWebsocketRequest {
  /**
   * Sent as a JSON-encoded WebSocket text frame to close the session cleanly. All
   * buffered audio will be processed by the model into events before the connection
   * closes.
   */
  export interface STTAutoFinalizeCloseCommand {
    /**
     * Command type. Send this as a JSON-encoded WebSocket text frame to close the
     * session.
     */
    type: 'close';
  }

  /**
   * Sent as a JSON-encoded WebSocket text frame to update model settings
   * mid-session.
   */
  export interface STTAutoFinalizeConfigCommand {
    /**
     * Command type. Send this as a JSON-encoded WebSocket text frame to update model
     * settings.
     */
    type: 'config';

    /**
     * Replaces the session's keyterms. Pass an empty list to clear them; omit the
     * field to keep them. Accepts up to 500 keyterms totaling 5000 characters.
     *
     * See [Keyterm prompting](https://docs.cartesia.ai/use-the-api/stt/keyterms) for
     * details.
     */
    keyterms?: Array<string>;

    /**
     * Replaces the session's language hints. Pass an empty list to clear them; omit
     * the field to keep them. Accepts up to 6 hints.
     *
     * Transcription accuracy improves when language hints match the audio. Hinting
     * more languages reduces efficacy.
     */
    language_hints?: Array<STTAPI.STTLanguage>;

    /**
     * Turn detection settings.
     */
    turn?: STTAutoFinalizeConfigCommand.Turn;
  }

  export namespace STTAutoFinalizeConfigCommand {
    /**
     * Turn detection settings.
     */
    export interface Turn {
      /**
       * Threshold below which to eager end the turn. Default: 0.6. Range: 0.3-0.8. Must
       * stay between the end and start thresholds.
       *
       * See
       * [Configuring turn detection](https://docs.cartesia.ai/use-the-api/stt/turns#configuring-turn-detection)
       * for details.
       */
      eager_end_threshold?: number;

      /**
       * Threshold below which to end the turn. Default: 0.3. Range: 0.05-0.5. Must stay
       * below the eager end threshold.
       *
       * See
       * [Configuring turn detection](https://docs.cartesia.ai/use-the-api/stt/turns#configuring-turn-detection)
       * for details.
       */
      end_threshold?: number;

      /**
       * The longest a turn can go without new transcript text before the model ends it,
       * in milliseconds. The clock restarts each time new text arrives, so low values
       * can end a turn while the user is still talking. We highly recommend not setting
       * it below the default, 5600. Lower values can cut users off mid-sentence. For
       * lower latency, use `turn.eager_end` instead. Default: 5600. Range: 640-11200.
       *
       * See
       * [Configuring turn detection](https://docs.cartesia.ai/use-the-api/stt/turns#configuring-turn-detection)
       * for details.
       */
      end_timeout_ms?: number;

      /**
       * Threshold above which to start the turn. Default: 0.8. Range: 0.5-0.9. Must stay
       * above the eager end threshold.
       *
       * See
       * [Configuring turn detection](https://docs.cartesia.ai/use-the-api/stt/turns#configuring-turn-detection)
       * for details.
       */
      start_threshold?: number;
    }
  }
}

/**
 * Events emitted by the server. Each event has a `type` field that discriminates
 * between message variants. All emitted text is final — the model does not revise
 * previous output. The `transcript` field is cumulative within a turn.
 */
export type STTAutoFinalizeWebsocketResponse =
  | STTAutoFinalizeConnected
  | STTAutoFinalizeTurnStart
  | STTAutoFinalizeTurnUpdate
  | STTAutoFinalizeTurnEagerEnd
  | STTAutoFinalizeTurnResume
  | STTAutoFinalizeTurnEnd
  | STTAPI.STTErrorResponse;

export interface AutoFinalizeWebsocketParams {
  /**
   * The encoding format for audio data sent to the STT WebSocket.
   */
  encoding: STTAPI.STTEncoding;

  /**
   * Models that support realtime speech-to-text (auto finalize). This mode detects
   * when the user is speaking and emits turn events. See
   * [the docs](https://docs.cartesia.ai/build-with-cartesia/stt-models/latest) for
   * all options.
   */
  model: STTAutoFinalizeModel;

  /**
   * Sample rate in Hz.
   */
  sample_rate: number;

  /**
   * Key terms to improve the recall of specific words and phrases.
   *
   * Pass multiple values to boost multiple terms. To boost one multi-word phrase,
   * join the words with a space. Accepts up to 500 keyterms totaling 5000
   * characters.
   *
   * Replace keyterms mid-session with a `config` message.
   *
   * See [Keyterm prompting](https://docs.cartesia.ai/use-the-api/stt/keyterms) for
   * details.
   */
  keyterm?: Array<string>;

  /**
   * Languages expected in the audio, up to 6 at a time. Transcription accuracy
   * improves when language hints match the audio. Hinting more languages reduces
   * efficacy.
   *
   * Replace language hints mid-session with a `config` message.
   */
  language_hint?: Array<STTAPI.STTLanguage>;

  /**
   * Threshold below which to eager end the turn. Default: 0.6. Range: 0.3-0.8. Must
   * stay between the end and start thresholds.
   *
   * See
   * [Configuring turn detection](https://docs.cartesia.ai/use-the-api/stt/turns#configuring-turn-detection)
   * for details.
   */
  turn_eager_end_threshold?: number;

  /**
   * Threshold below which to end the turn. Default: 0.3. Range: 0.05-0.5. Must stay
   * below the eager end threshold.
   *
   * See
   * [Configuring turn detection](https://docs.cartesia.ai/use-the-api/stt/turns#configuring-turn-detection)
   * for details.
   */
  turn_end_threshold?: number;

  /**
   * The longest a turn can go without new transcript text before the model ends it,
   * in milliseconds. The clock restarts each time new text arrives, so low values
   * can end a turn while the user is still talking. We highly recommend not setting
   * it below the default, 5600. Lower values can cut users off mid-sentence. For
   * lower latency, use `turn.eager_end` instead. Default: 5600. Range: 640-11200.
   *
   * See
   * [Configuring turn detection](https://docs.cartesia.ai/use-the-api/stt/turns#configuring-turn-detection)
   * for details.
   */
  turn_end_timeout_ms?: number;

  /**
   * Threshold above which to start the turn. Default: 0.8. Range: 0.5-0.9. Must stay
   * above the eager end threshold.
   *
   * See
   * [Configuring turn detection](https://docs.cartesia.ai/use-the-api/stt/turns#configuring-turn-detection)
   * for details.
   */
  turn_start_threshold?: number;
}

export declare namespace AutoFinalize {
  export {
    type STTAutoFinalizeConnected as STTAutoFinalizeConnected,
    type STTAutoFinalizeModel as STTAutoFinalizeModel,
    type STTAutoFinalizeTurnEagerEnd as STTAutoFinalizeTurnEagerEnd,
    type STTAutoFinalizeTurnEnd as STTAutoFinalizeTurnEnd,
    type STTAutoFinalizeTurnResume as STTAutoFinalizeTurnResume,
    type STTAutoFinalizeTurnStart as STTAutoFinalizeTurnStart,
    type STTAutoFinalizeTurnUpdate as STTAutoFinalizeTurnUpdate,
    type STTAutoFinalizeWebsocketRequest as STTAutoFinalizeWebsocketRequest,
    type STTAutoFinalizeWebsocketResponse as STTAutoFinalizeWebsocketResponse,
    type AutoFinalizeWebsocketParams as AutoFinalizeWebsocketParams,
  };
}
