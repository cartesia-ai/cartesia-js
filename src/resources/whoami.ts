// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';

export class WhoamiResource extends APIResource {
  /**
   * Returns the organization and API key the request authenticates with. Accepts
   * standard and admin API keys. Use it to confirm which organization a key belongs
   * to and whether it is an admin key.
   */
  retrieve(options?: RequestOptions): APIPromise<Whoami> {
    return this._client.get('/whoami', options);
  }
}

/**
 * The organization and API key a request authenticates with.
 */
export interface Whoami {
  /**
   * Description set when the key was created.
   */
  key_description: string;

  /**
   * Stable identifier for the API key. Safe to expose.
   */
  key_id: string;

  /**
   * Which kind of API key authenticated the request.
   */
  key_type: 'standard' | 'admin';

  /**
   * ID of the organization the key belongs to.
   */
  org_id: string;

  /**
   * Display name of the organization.
   */
  org_name: string;
}

export declare namespace WhoamiResource {
  export { type Whoami as Whoami };
}
