// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as VoicesAPI from './voices';
import { VoicesCursorIDPage } from './voices';
import { APIPromise } from '../core/api-promise';
import { CursorIDPage, type CursorIDPageParams, PagePromise } from '../core/pagination';
import { buildHeaders } from '../internal/headers';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class FineTunes extends APIResource {
  /**
   * Create a new fine-tune
   */
  create(body: FineTuneCreateParams, options?: RequestOptions): APIPromise<FineTune> {
    return this._client.post('/fine-tunes/', { body, ...options });
  }

  /**
   * Retrieve a specific fine-tune by ID
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<FineTune> {
    return this._client.get(path`/fine-tunes/${id}`, options);
  }

  /**
   * Paginated list of all fine-tunes for the authenticated user
   */
  list(
    query: FineTuneListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<FineTunesCursorIDPage, FineTune> {
    return this._client.getAPIList('/fine-tunes/', CursorIDPage<FineTune>, { query, ...options });
  }

  /**
   * Delete a fine-tune
   */
  delete(id: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/fine-tunes/${id}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * List all voices created from a fine-tune
   */
  listVoices(
    id: string,
    query: FineTuneListVoicesParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<VoicesCursorIDPage, VoicesAPI.Voice> {
    return this._client.getAPIList(path`/fine-tunes/${id}/voices`, CursorIDPage<VoicesAPI.Voice>, {
      query,
      ...options,
    });
  }
}

export type FineTunesCursorIDPage = CursorIDPage<FineTune>;

/**
 * Information about a fine-tune
 */
export interface FineTune {
  /**
   * Unique identifier for the fine-tune
   */
  id: string;

  /**
   * ID of the dataset used for fine-tuning
   */
  dataset: string;

  /**
   * Description of the fine-tune
   */
  description: string;

  /**
   * Language code of the fine-tune
   */
  language: string;

  /**
   * Base model identifier for the fine-tune
   */
  model_id: string;

  /**
   * Name of the fine-tune
   */
  name: string;

  /**
   * Current status of the fine-tune
   */
  status: 'created' | 'training' | 'completed' | 'failed';

  /**
   * Catalog accent id from GET /accents (for example `southern-us` or `parisian`).
   * Display names are rejected on this API version. The SDK lists the accents it was
   * generated with; newer ids from GET /accents are accepted too.
   */
  accent?: VoicesAPI.VoiceAccent | null;
}

/**
 * Base model for a fine-tune. See
 * [the docs](https://docs.cartesia.ai/api-reference/fine-tunes/create#body-model-id)
 * for all options.
 */
export type FineTuneBaseModel = 'sonic-3-2026-01-12' | (string & {});

export interface FineTuneCreateParams {
  /**
   * Dataset ID containing training files
   */
  dataset: string;

  /**
   * Description for the fine-tune
   */
  description: string;

  /**
   * Language code for the fine-tune
   */
  language: string;

  /**
   * Base model for a fine-tune. See
   * [the docs](https://docs.cartesia.ai/api-reference/fine-tunes/create#body-model-id)
   * for all options.
   */
  model_id: FineTuneBaseModel;

  /**
   * Name for the new fine-tune
   */
  name: string;

  /**
   * Catalog accent id from GET /accents (for example `southern-us` or `parisian`).
   * Display names are rejected on this API version. The SDK lists the accents it was
   * generated with; newer ids from GET /accents are accepted too.
   */
  accent?: VoicesAPI.VoiceAccent | null;
}

export interface FineTuneListParams extends CursorIDPageParams {
  /**
   * The number of fine-tunes to return per page, ranging between 1 and 100.
   */
  limit?: number | null;
}

export interface FineTuneListVoicesParams extends CursorIDPageParams {
  /**
   * The number of voices to return per page, ranging between 1 and 100.
   */
  limit?: number | null;
}

export declare namespace FineTunes {
  export {
    type FineTune as FineTune,
    type FineTuneBaseModel as FineTuneBaseModel,
    type FineTunesCursorIDPage as FineTunesCursorIDPage,
    type FineTuneCreateParams as FineTuneCreateParams,
    type FineTuneListParams as FineTuneListParams,
    type FineTuneListVoicesParams as FineTuneListVoicesParams,
  };
}

export { type VoicesCursorIDPage };
