// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as TTSAPI from '../../tts';
import * as CallsAPI from './calls';
import { CallBatchesCursorIDPage } from './calls';
import { APIPromise } from '../../../core/api-promise';
import { CursorIDPage, type CursorIDPageParams, PagePromise } from '../../../core/pagination';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class Batches extends APIResource {
  /**
   * Queues a batch of outbound calls. Calls are issued gradually, subject to the
   * organization's and the batch's concurrency limits.
   *
   * @example
   * ```ts
   * const callBatch = await client.agents.calls.batches.create({
   *   agent_id: 'agent_id',
   *   from_number_id: 'from_number_id',
   *   name: 'name',
   *   recipients: [{ to_number: 'to_number' }],
   * });
   * ```
   */
  create(body: BatchCreateParams, options?: RequestOptions): APIPromise<CallsAPI.CallBatch> {
    return this._client.post('/agents/calls/batches', { body, ...options });
  }

  /**
   * Retrieves a batch and the current status of each of its recipients.
   *
   * @example
   * ```ts
   * const callBatch =
   *   await client.agents.calls.batches.retrieve('batch_id');
   * ```
   */
  retrieve(batchID: string, options?: RequestOptions): APIPromise<CallsAPI.CallBatch> {
    return this._client.get(path`/agents/calls/batches/${batchID}`, options);
  }

  /**
   * List Call Batches
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const callBatch of client.agents.calls.batches.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: BatchListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<CallBatchesCursorIDPage, CallsAPI.CallBatch> {
    return this._client.getAPIList('/agents/calls/batches', CursorIDPage<CallsAPI.CallBatch>, {
      query,
      ...options,
    });
  }

  /**
   * Stops dialing the batch's queued calls. Calls already in flight are left to
   * finish. Idempotent.
   *
   * @example
   * ```ts
   * const callBatch = await client.agents.calls.batches.cancel(
   *   'batch_id',
   * );
   * ```
   */
  cancel(batchID: string, options?: RequestOptions): APIPromise<CallsAPI.CallBatch> {
    return this._client.post(path`/agents/calls/batches/${batchID}/cancel`, options);
  }

  /**
   * Re-queues the batch's recipients whose latest call attempt failed or went
   * unanswered, so the dispatcher dials them again. Recipients that successfully
   * completed their call are left untouched. A cancelled batch cannot be retried.
   *
   * @example
   * ```ts
   * const callBatch = await client.agents.calls.batches.retry(
   *   'batch_id',
   * );
   * ```
   */
  retry(batchID: string, options?: RequestOptions): APIPromise<CallsAPI.CallBatch> {
    return this._client.post(path`/agents/calls/batches/${batchID}/retry`, options);
  }
}

export interface BatchCreateParams {
  /**
   * The identifier of the agent that handles the batch's calls.
   */
  agent_id: string;

  /**
   * The identifier of the phone number to place calls from. The attached provider
   * handles outbound calling for this number.
   */
  from_number_id: string;

  /**
   * A label for the batch.
   */
  name: string;

  /**
   * Destinations, each with optional dynamic variables and configuration overrides.
   *
   * Each recipient's `config_overrides` are validated when the batch is created and
   * again when its call is dialed.
   */
  recipients: Array<BatchCreateParams.Recipient>;

  /**
   * Maximum call duration in minutes. Omit to use the default (480 minutes).
   */
  max_call_duration_minutes?: number;

  /**
   * The region from which the batch's outbound calls are dispatched. Valid only when
   * `from_number_id` is a SIP-trunk number; rejected for other telephony account
   * types. Omit to derive the region from the telephony account.
   */
  region?: 'US' | 'EU' | 'APAC';

  /**
   * Seconds to wait for the callee to answer before giving up. Omit to use the
   * default (60 seconds).
   */
  ringing_timeout_seconds?: number;

  /**
   * When to start dispatching the batch, as an RFC3339 timestamp with a timezone
   * offset (e.g. `2026-06-15T16:00:00Z`). Must be in the future and within 30 days.
   * Omit to dispatch immediately.
   */
  scheduled_at?: string;

  /**
   * Maximum number of calls from this batch to dial concurrently. Must not exceed
   * the organization's concurrency limit. Omit to default to half of the
   * organization's agent-call concurrency limit, leaving headroom for other calls.
   */
  target_concurrency_limit?: number;
}

export namespace BatchCreateParams {
  /**
   * Destination, dynamic variables and configuration overrides for one outbound call
   */
  export interface Recipient {
    /**
     * Destination phone number for this outbound call, in E.164 format (e.g.,
     * `+14155559876`).
     */
    to_number: string;

    /**
     * Override a managed agent's settings for this call. Only the fields listed here
     * can be overridden. Omitted fields inherit their values from the selected agent
     * version.
     */
    config_overrides?: Recipient.ConfigOverrides;

    /**
     * Custom values for this call. Supply values for variables used in the welcome
     * message.
     *
     * Names are case-sensitive, up to 64 characters, and use letters, digits, or
     * underscores. Start with a letter or underscore; `system__` and `secret__`
     * prefixes are reserved. Limited to 16 KiB of UTF-8 JSON.
     */
    dynamic_variables?: { [key: string]: string | number | boolean };
  }

  export namespace Recipient {
    /**
     * Override a managed agent's settings for this call. Only the fields listed here
     * can be overridden. Omitted fields inherit their values from the selected agent
     * version.
     */
    export interface ConfigOverrides {
      audio?: ConfigOverrides.Audio;

      /**
       * Message spoken when the call begins. Set to `null` to wait for the caller to
       * speak first. If the call's primary language has a preset with its own
       * `initial_message`, that message is used instead.
       */
      initial_message?: string | null;

      /**
       * Controls how the agent handles interruptions while `initial_message` plays
       * during this call. `allow` lets the caller interrupt it, `ignore` plays it in
       * full without replying, and `respond_after` plays it in full, then replies.
       */
      initial_message_interruptions?: 'allow' | 'ignore' | 'respond_after';

      /**
       * Instructions that define the agent's behavior for this call.
       */
      instructions?: string;

      language?: ConfigOverrides.Language;

      /**
       * When enabled, starts generating an LLM response eagerly during this call to
       * reduce perceived latency, before confirming that the user's turn has ended. May
       * increase LLM costs.
       */
      speculative_generation?: boolean;
    }

    export namespace ConfigOverrides {
      export interface Audio {
        input?: Audio.Input;

        output?: Audio.Output;
      }

      export namespace Audio {
        export interface Input {
          /**
           * Noise suppression applied to incoming audio during this call. Use `off` to
           * disable it, `auto` for the default level, or `max` for stronger suppression.
           */
          noise_suppression?: 'off' | 'auto' | 'max';
        }

        export interface Output {
          /**
           * The primary emotions are `neutral`, `calm`, `angry`, `content`, `sad`, `scared`.
           * For more options, see
           * [Prompting Sonic-3](https://docs.cartesia.ai/build-with-cartesia/sonic-3/volume-speed-emotion#emotion-controls-beta).
           */
          emotion?: TTSAPI.Emotion | null;

          /**
           * Speech speed multiplier from `0.6` to `1.5`. Set to `null` to use the default
           * speed.
           */
          speed?: number | null;

          /**
           * ID of the voice used for agent speech during this call.
           */
          voice_id?: string;
        }
      }

      export interface Language {
        /**
         * Other languages the caller can switch to during this call, in order. Each is a
         * language, such as `fr`, or a locale, such as `es-MX`. Replaces the published
         * list; `[]` allows none. Omit to inherit the published list. Each base language
         * may appear only once, except that the primary may repeat here.
         */
        additional?: Array<string>;

        /**
         * Settings for each language during this call, keyed by a language, such as `es`,
         * or a locale, such as `es-MX`. Replaces the published presets; `{}` clears them.
         * Omit to inherit the published presets. A preset applies whenever the agent
         * speaks exactly its tag, the primary included.
         */
        presets?: { [key: string]: Language.Presets };

        /**
         * Primary language used for this call. Omit to inherit the published language or
         * set to `null` to use English (`en`).
         */
        primary?:
          | 'en'
          | 'fr'
          | 'de'
          | 'es'
          | 'pt'
          | 'zh'
          | 'ja'
          | 'hi'
          | 'it'
          | 'ko'
          | 'nl'
          | 'pl'
          | 'ru'
          | 'sv'
          | 'tr'
          | 'tl'
          | 'bg'
          | 'ro'
          | 'ar'
          | 'cs'
          | 'el'
          | 'fi'
          | 'hr'
          | 'ms'
          | 'sk'
          | 'da'
          | 'ta'
          | 'uk'
          | 'hu'
          | 'no'
          | 'vi'
          | 'bn'
          | 'th'
          | 'he'
          | 'ka'
          | 'id'
          | 'te'
          | 'gu'
          | 'kn'
          | 'ml'
          | 'mr'
          | 'pa'
          | 'or'
          | 'ur'
          | 'bg-BG'
          | 'bn-IN'
          | 'cs-CZ'
          | 'da-DK'
          | 'de-DE'
          | 'el-GR'
          | 'en-AU'
          | 'en-CA'
          | 'en-GB'
          | 'en-IE'
          | 'en-IN'
          | 'en-NZ'
          | 'en-SG'
          | 'en-US'
          | 'en-ZA'
          | 'es-ES'
          | 'es-MX'
          | 'es-US'
          | 'fi-FI'
          | 'fr-CA'
          | 'fr-FR'
          | 'gu-IN'
          | 'he-IL'
          | 'hi-IN'
          | 'hr-HR'
          | 'hu-HU'
          | 'id-ID'
          | 'it-IT'
          | 'ja-JP'
          | 'ka-GE'
          | 'kn-IN'
          | 'ko-KR'
          | 'ml-IN'
          | 'mr-IN'
          | 'ms-MY'
          | 'nl-BE'
          | 'nl-NL'
          | 'no-NO'
          | 'or-IN'
          | 'pa-IN'
          | 'pl-PL'
          | 'pt-BR'
          | 'pt-PT'
          | 'ro-RO'
          | 'ru-RU'
          | 'sk-SK'
          | 'sv-SE'
          | 'ta-IN'
          | 'te-IN'
          | 'th-TH'
          | 'tl-PH'
          | 'tr-TR'
          | 'uk-UA'
          | 'ur-IN'
          | 'vi-VN'
          | 'zh-CN'
          | null;
      }

      export namespace Language {
        export interface Presets {
          /**
           * Message the agent says first when this call starts in this language, in place of
           * the top-level `initial_message`, including one set in these overrides. Set it to
           * `""` for no introduction, so the agent stays silent until the user speaks. May
           * include dynamic variables, such as `{{customer_name}}`. If a variable used here
           * has no value when the call starts, the call is refused with a
           * missing_dynamic_variables error.
           */
          initial_message?: string;

          /**
           * Locale the agent uses to read this language's numbers, dates and currencies,
           * such as `en-IN`. Omit to use the language's own rules.
           */
          normalization?: string;

          /**
           * ID of the voice the agent speaks this language with, instead of
           * `audio.output.voice_id`.
           */
          voice_id?: string;
        }
      }
    }
  }
}

export interface BatchListParams extends CursorIDPageParams {
  /**
   * Filter to batches for this agent.
   */
  agent_id?: string | null;

  /**
   * (Pagination option) The number of batches to return per page, ranging between 1
   * and 100.
   */
  limit?: number | null;
}

export declare namespace Batches {
  export { type BatchCreateParams as BatchCreateParams, type BatchListParams as BatchListParams };
}

export { type CallBatchesCursorIDPage };
