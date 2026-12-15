// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { CursorIDPage, type CursorIDPageParams, PagePromise } from '../core/pagination';
import { buildHeaders } from '../internal/headers';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class PronunciationDicts extends APIResource {
  /**
   * Create a new pronunciation dictionary
   */
  create(body: PronunciationDictCreateParams, options?: RequestOptions): APIPromise<PronunciationDict> {
    return this._client.post('/pronunciation-dicts/', { body, ...options });
  }

  /**
   * Retrieve a specific pronunciation dictionary by ID
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<PronunciationDict> {
    return this._client.get(path`/pronunciation-dicts/${id}`, options);
  }

  /**
   * Update a pronunciation dictionary
   */
  update(
    id: string,
    body: PronunciationDictUpdateParams,
    options?: RequestOptions,
  ): APIPromise<PronunciationDict> {
    return this._client.patch(path`/pronunciation-dicts/${id}`, { body, ...options });
  }

  /**
   * List all pronunciation dictionaries for the authenticated user
   */
  list(
    query: PronunciationDictListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<PronunciationDictsCursorIDPage, PronunciationDict> {
    return this._client.getAPIList('/pronunciation-dicts/', CursorIDPage<PronunciationDict>, {
      query,
      ...options,
    });
  }

  /**
   * Delete a pronunciation dictionary
   */
  delete(id: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/pronunciation-dicts/${id}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }
}

export type PronunciationDictsCursorIDPage = CursorIDPage<PronunciationDict>;

/**
 * A dictionary of text-to-pronunciation mappings
 */
export interface PronunciationDict {
  /**
   * Unique identifier for the pronunciation dictionary
   */
  id: string;

  /**
   * Who can use the resource. `private` means only the owner can use the resource.
   * `public` means everyone can use the resource.
   */
  access: 'private' | 'public';

  /**
   * ISO 8601 timestamp of when the dictionary was created
   */
  created_at: string;

  /**
   * Description of the pronunciation dictionary
   */
  description: string;

  /**
   * Whether your organization owns the pronunciation dictionary
   */
  is_owner: boolean;

  /**
   * List of text-to-pronunciation mappings
   */
  items: Array<PronunciationDictItem>;

  /**
   * Name of the pronunciation dictionary
   */
  name: string;

  /**
   * Whether this dictionary is pinned for the user
   */
  pinned: boolean;

  /**
   * ISO 8601 timestamp of when the dictionary was last updated
   */
  updated_at: string;

  /**
   * When the resource is returned by the list endpoint. `owner` means the resource
   * appears for the owner only. `all` means the resource appears for all users.
   */
  visibility: 'owner' | 'all';

  /**
   * Total number of entries in the dictionary
   */
  item_count?: number;
}

/**
 * A pronunciation dictionary item mapping text to a custom pronunciation
 */
export interface PronunciationDictItem {
  /**
   * A phonetic representation or text to be said in place of the original text
   */
  pronunciation: string;

  /**
   * The original text to be replaced
   */
  text: string;

  /**
   * Present only when true. Omitted means false: match every capitalization of
   * `text` (Sonic 3.6). When true, keep existing matching: lowercase keys also match
   * sentence-start capitalization (`cat`/`Cat`, not `CAT`).
   */
  case_sensitive?: boolean;
}

export interface PronunciationDictCreateParams {
  /**
   * Name for the new pronunciation dictionary
   */
  name: string;

  /**
   * Who can use the dictionary. `public` lets any Cartesia user with the dictionary
   * ID use it. `private` restricts it to your organization.
   */
  access?: 'private' | 'public';

  /**
   * Description of the pronunciation dictionary
   */
  description?: string;

  /**
   * Optional initial list of pronunciation mappings
   */
  items?: Array<PronunciationDictCreateParams.Item> | null;
}

export namespace PronunciationDictCreateParams {
  /**
   * A text-to-pronunciation mapping to add to a dictionary
   */
  export interface Item {
    /**
     * A phonetic representation or text to be said in place of the original text
     */
    pronunciation: string;

    /**
     * The original text to be replaced
     */
    text: string;

    /**
     * When omitted or true (default), keep existing matching: lowercase keys also
     * match sentence-start capitalization (`cat`/`Cat`, not `CAT`). When false, match
     * every capitalization of `text` (Sonic 3.6).
     */
    case_sensitive?: boolean;
  }
}

export interface PronunciationDictUpdateParams {
  /**
   * Who can use the dictionary. `public` lets any Cartesia user with the dictionary
   * ID use it. `private` restricts it to your organization.
   */
  access?: 'private' | 'public';

  /**
   * New description for the pronunciation dictionary
   */
  description?: string;

  /**
   * Updated list of pronunciation mappings
   */
  items?: Array<PronunciationDictUpdateParams.Item> | null;

  /**
   * New name for the pronunciation dictionary
   */
  name?: string | null;
}

export namespace PronunciationDictUpdateParams {
  /**
   * A text-to-pronunciation mapping to add to a dictionary
   */
  export interface Item {
    /**
     * A phonetic representation or text to be said in place of the original text
     */
    pronunciation: string;

    /**
     * The original text to be replaced
     */
    text: string;

    /**
     * When omitted or true (default), keep existing matching: lowercase keys also
     * match sentence-start capitalization (`cat`/`Cat`, not `CAT`). When false, match
     * every capitalization of `text` (Sonic 3.6).
     */
    case_sensitive?: boolean;
  }
}

export interface PronunciationDictListParams extends CursorIDPageParams {
  /**
   * The number of dictionaries to return per page, ranging between 1 and 100.
   */
  limit?: number | null;
}

export declare namespace PronunciationDicts {
  export {
    type PronunciationDict as PronunciationDict,
    type PronunciationDictItem as PronunciationDictItem,
    type PronunciationDictsCursorIDPage as PronunciationDictsCursorIDPage,
    type PronunciationDictCreateParams as PronunciationDictCreateParams,
    type PronunciationDictUpdateParams as PronunciationDictUpdateParams,
    type PronunciationDictListParams as PronunciationDictListParams,
  };
}
