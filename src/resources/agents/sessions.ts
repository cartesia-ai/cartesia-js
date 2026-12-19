// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as TTSAPI from '../tts';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Sessions extends APIResource {
  /**
   * Creates a WebRTC session on your trusted server and returns credentials for the
   * browser to join. Authenticate this request with an API key; access tokens,
   * including returned session tokens, cannot create sessions.
   *
   * @example
   * ```ts
   * const response = await client.agents.sessions.createWebrtc(
   *   'x',
   * );
   * ```
   */
  createWebrtc(
    agentID: string,
    body: SessionCreateWebrtcParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<SessionCreateWebrtcResponse> {
    return this._client.post(path`/v1/agents/webrtc/${agentID}/sessions`, { body, ...options });
  }

  /**
   * Creates a call-bound WebSocket session on your trusted server and returns a
   * session token for the browser to connect. Authenticate this request with an API
   * key; access tokens, including returned session tokens, cannot create sessions.
   *
   * @example
   * ```ts
   * const response =
   *   await client.agents.sessions.createWebsocket('x');
   * ```
   */
  createWebsocket(
    agentID: string,
    body: SessionCreateWebsocketParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<SessionCreateWebsocketResponse> {
    return this._client.post(path`/v1/agents/websocket/${agentID}/sessions`, { body, ...options });
  }
}

export interface SessionCreateWebrtcResponse {
  /**
   * Short-lived LiveKit participant token for the browser connection. Do not log it.
   */
  token: string;

  /**
   * ID of the pre-created call.
   */
  call_id: string;

  /**
   * Connection deadline. Create a new session if the browser does not join before
   * this time.
   */
  expires_at: string;

  /**
   * LiveKit room the browser joins.
   */
  room: string;

  /**
   * LiveKit server URL the browser connects to.
   */
  url: string;
}

export interface SessionCreateWebsocketResponse {
  /**
   * Opaque, short-lived, single-use session token. Do not inspect or log it.
   */
  token: string;

  /**
   * ID of the pre-created call. The `session_ready` event returns the same value.
   */
  call_id: string;

  /**
   * Connection deadline, currently four minutes after creation. Use this timestamp
   * rather than calculating the deadline.
   */
  expires_at: string;

  /**
   * WebSocket URL for this agent. Append the returned session token as the
   * `access_token` query parameter.
   */
  url: string;
}

export interface SessionCreateWebrtcParams {
  /**
   * Override a managed agent's settings for this call. Only the fields listed here
   * can be overridden. Omitted fields inherit their values from the selected agent
   * version.
   */
  config_overrides?: SessionCreateWebrtcParams.ConfigOverrides;

  /**
   * Trusted values that Cartesia stores on the call and supplies to the agent.
   */
  dynamic_variables?: { [key: string]: string | number | boolean };
}

export namespace SessionCreateWebrtcParams {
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

export interface SessionCreateWebsocketParams {
  /**
   * Override a managed agent's settings for this call. Only the fields listed here
   * can be overridden. Omitted fields inherit their values from the selected agent
   * version.
   */
  config_overrides?: SessionCreateWebsocketParams.ConfigOverrides;

  /**
   * Trusted values that Cartesia stores on the call and supplies to the agent.
   */
  dynamic_variables?: { [key: string]: string | number | boolean };
}

export namespace SessionCreateWebsocketParams {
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

export declare namespace Sessions {
  export {
    type SessionCreateWebrtcResponse as SessionCreateWebrtcResponse,
    type SessionCreateWebsocketResponse as SessionCreateWebsocketResponse,
    type SessionCreateWebrtcParams as SessionCreateWebrtcParams,
    type SessionCreateWebsocketParams as SessionCreateWebsocketParams,
  };
}
