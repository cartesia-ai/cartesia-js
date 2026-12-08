// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { CursorIDPage, type CursorIDPageParams, PagePromise } from '../../core/pagination';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class TrafficAllocations extends APIResource {
  /**
   * Get Current Traffic Allocation
   *
   * @example
   * ```ts
   * const trafficAllocation =
   *   await client.agents.trafficAllocations.retrieve(
   *     'agent_id',
   *   );
   * ```
   */
  retrieve(agentID: string, options?: RequestOptions): APIPromise<TrafficAllocation> {
    return this._client.get(path`/agents/${agentID}/traffic-allocation`, options);
  }

  /**
   * Update Traffic Allocation
   *
   * @example
   * ```ts
   * const trafficAllocation =
   *   await client.agents.trafficAllocations.update(
   *     'agent_id',
   *     {
   *       targets: [
   *         { percentage: 1, version_id: 'version_id' },
   *       ],
   *     },
   *   );
   * ```
   */
  update(
    agentID: string,
    body: TrafficAllocationUpdateParams,
    options?: RequestOptions,
  ): APIPromise<TrafficAllocation> {
    return this._client.put(path`/agents/${agentID}/traffic-allocation`, { body, ...options });
  }

  /**
   * List Traffic Allocations
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const trafficAllocation of client.agents.trafficAllocations.list(
   *   'agent_id',
   * )) {
   *   // ...
   * }
   * ```
   */
  list(
    agentID: string,
    query: TrafficAllocationListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<TrafficAllocationsCursorIDPage, TrafficAllocation> {
    return this._client.getAPIList(
      path`/agents/${agentID}/traffic-allocations`,
      CursorIDPage<TrafficAllocation>,
      { query, ...options },
    );
  }

  /**
   * Clear Traffic Allocation
   *
   * @example
   * ```ts
   * await client.agents.trafficAllocations.clear('agent_id');
   * ```
   */
  clear(agentID: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/agents/${agentID}/traffic-allocation`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }
}

export type TrafficAllocationsCursorIDPage = CursorIDPage<TrafficAllocation>;

export interface TrafficAllocation {
  /**
   * The unique ID of this immutable allocation revision.
   */
  id: string;

  /**
   * The agent whose calls use this allocation.
   */
  agent_id: string;

  /**
   * How Cartesia assigns phone calls to version targets. `sticky_by_caller` keeps an
   * external phone number on the same version while the traffic split stays the
   * same. It uses the caller number for inbound calls and the destination number for
   * outbound calls. `random_per_call` assigns each new phone call separately. Web
   * calls that use traffic allocation are always assigned per call, so this setting
   * does not affect them.
   */
  assignment_strategy: 'sticky_by_caller' | 'random_per_call';

  /**
   * When this allocation revision was created.
   */
  created_at: string;

  /**
   * ID of the user or API key that created this allocation revision.
   */
  created_by: string;

  /**
   * The agent's monotonically increasing allocation revision.
   */
  revision: number;

  /**
   * Version targets in deterministic routing order. An empty list marks a cleared
   * revision in allocation history.
   */
  targets: Array<TrafficAllocation.Target>;
}

export namespace TrafficAllocation {
  export interface Target {
    /**
     * The percentage of new calls assigned to this version.
     */
    percentage: number;

    /**
     * The ID of an immutable version of this agent.
     */
    version_id: string;
  }
}

export interface TrafficAllocationUpdateParams {
  /**
   * One to five unique versions whose percentages total exactly 100.
   */
  targets: Array<TrafficAllocationUpdateParams.Target>;

  /**
   * How Cartesia assigns phone calls to version targets. `sticky_by_caller` keeps an
   * external phone number on the same version while the traffic split stays the
   * same. It uses the caller number for inbound calls and the destination number for
   * outbound calls. `random_per_call` assigns each new phone call separately. Web
   * calls that use traffic allocation are always assigned per call, so this setting
   * does not affect them.
   */
  assignment_strategy?: 'sticky_by_caller' | 'random_per_call';
}

export namespace TrafficAllocationUpdateParams {
  export interface Target {
    /**
     * The percentage of new calls assigned to this version.
     */
    percentage: number;

    /**
     * The ID of an immutable version of this agent.
     */
    version_id: string;
  }
}

export interface TrafficAllocationListParams extends CursorIDPageParams {
  /**
   * The number of allocation revisions to return, from 1 to 100.
   */
  limit?: number;
}

export declare namespace TrafficAllocations {
  export {
    type TrafficAllocation as TrafficAllocation,
    type TrafficAllocationsCursorIDPage as TrafficAllocationsCursorIDPage,
    type TrafficAllocationUpdateParams as TrafficAllocationUpdateParams,
    type TrafficAllocationListParams as TrafficAllocationListParams,
  };
}
