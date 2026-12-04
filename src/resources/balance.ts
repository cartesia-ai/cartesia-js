// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';

export class Balance extends APIResource {
  /**
   * Returns your remaining model credits and voice agent balance, the same balances
   * as the Subscription page in the playground. For credits used over time, see Get
   * Credit Usage.
   */
  retrieve(options?: RequestOptions): APIPromise<BalanceRetrieveResponse> {
    return this._client.get('/balance', options);
  }
}

export interface BalanceRetrieveResponse {
  /**
   * When the balance was read.
   */
  as_of: string;

  /**
   * Voice agent balance remaining, in US cents. `4210` is $42.10. Can be negative
   * when calls run past the balance.
   */
  remaining_agent_cents: number;

  /**
   * Model credits remaining.
   */
  remaining_credits: number;
}

export declare namespace Balance {
  export { type BalanceRetrieveResponse as BalanceRetrieveResponse };
}
