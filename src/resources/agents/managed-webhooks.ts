// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class ManagedWebhooks extends APIResource {
  /**
   * Creates a webhook that can be attached to agents
   *
   * @example
   * ```ts
   * const managedWebhook =
   *   await client.agents.managedWebhooks.create({
   *     url: 'https://example.com/cartesia/webhooks',
   *   });
   * ```
   */
  create(
    body: ManagedWebhookCreateParams,
    options?: RequestOptions,
  ): APIPromise<ManagedWebhookCreateResponse> {
    return this._client.post('/v1/agents/webhooks', { body, ...options });
  }

  /**
   * Returns one webhook. The signing secret is never included.
   *
   * @example
   * ```ts
   * const managedWebhook =
   *   await client.agents.managedWebhooks.retrieve('x');
   * ```
   */
  retrieve(webhookID: string, options?: RequestOptions): APIPromise<ManagedWebhook> {
    return this._client.get(path`/v1/agents/webhooks/${webhookID}`, options);
  }

  /**
   * Updates the name, URL, or disabled state. Omitted fields keep their values. A
   * disabled webhook receives no requests. Changes reach every agent that references
   * the webhook and create no agent versions.
   *
   * @example
   * ```ts
   * const managedWebhook =
   *   await client.agents.managedWebhooks.update('x');
   * ```
   */
  update(
    webhookID: string,
    body: ManagedWebhookUpdateParams,
    options?: RequestOptions,
  ): APIPromise<ManagedWebhook> {
    return this._client.patch(path`/v1/agents/webhooks/${webhookID}`, { body, ...options });
  }

  /**
   * Returns the webhooks in your account, including legacy webhooks
   *
   * @example
   * ```ts
   * const managedWebhooks =
   *   await client.agents.managedWebhooks.list();
   * ```
   */
  list(
    query: ManagedWebhookListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ManagedWebhookListResponse> {
    return this._client.get('/v1/agents/webhooks', { query, ...options });
  }

  /**
   * Fails while the webhook's `agents` includes a managed agent. Deleting the
   * webhook detaches it from any Line SDK agents listed there.
   *
   * @example
   * ```ts
   * await client.agents.managedWebhooks.delete('x');
   * ```
   */
  delete(webhookID: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/v1/agents/webhooks/${webhookID}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Sends a signed `webhook_test` event with the body
   * `{"type":"webhook_test","timestamp":"...","data":{"webhook_id":"..."}}`. Check
   * `status` to see whether delivery succeeded. Failed test webhooks are not
   * retried. If Cartesia cannot confirm the result within about 20 seconds, the API
   * returns 504. The event may still arrive. Check your logs before testing again.
   * Legacy webhooks cannot be tested. Test events are limited to 10 requests per
   * minute per account.
   *
   * @example
   * ```ts
   * const managedWebhookTestResult =
   *   await client.agents.managedWebhooks.sendTestEvent('x');
   * ```
   */
  sendTestEvent(webhookID: string, options?: RequestOptions): APIPromise<ManagedWebhookTestResult> {
    return this._client.post(path`/v1/agents/webhooks/${webhookID}/test`, { maxRetries: 0, ...options });
  }
}

export interface ManagedWebhook {
  /**
   * Unique identifier for the webhook
   */
  id: string;

  /**
   * Agents that use the webhook, in their current configuration or in an older
   * version that still takes calls, and which fields reference it:
   * `event_webhook_id` and `initiation_webhook_id` on managed agents, `webhook_id`
   * on Line SDK agents. Deleting the webhook is refused while a managed agent is
   * listed. Ordered by agent name.
   */
  agents: Array<ManagedWebhook.Agent>;

  /**
   * An RFC 3339 / ISO 8601 date-time string with timezone (e.g.
   * `2025-04-16T12:34:56.789Z`).
   */
  created_at: string;

  /**
   * Whether the webhook is disabled. A disabled webhook receives no requests.
   */
  disabled: boolean;

  /**
   * `true` for a webhook created with the legacy `POST /agents/webhooks` API. A
   * legacy webhook receives the [legacy events](/agents/webhooks#legacy-webhooks)
   * instead of `call_ended`, authenticates with `X-Webhook-Secret`, and can't be a
   * pre-call webhook
   */
  legacy: boolean;

  /**
   * Name shown for the webhook
   */
  name: string | null;

  /**
   * An RFC 3339 / ISO 8601 date-time string with timezone (e.g.
   * `2025-04-16T12:34:56.789Z`).
   */
  updated_at: string;

  /**
   * The configured webhook URL
   */
  url: string;
}

export namespace ManagedWebhook {
  export interface Agent {
    /**
     * Unique identifier for the agent
     */
    id: string;

    /**
     * The fields in the agent's current configuration that use the webhook. Empty when
     * only an older version of the agent that still takes calls uses it.
     */
    fields: Array<'event_webhook_id' | 'initiation_webhook_id' | 'webhook_id'>;

    /**
     * Name of the agent
     */
    name: string;

    /**
     * Whether an older version of the agent that still takes calls uses the webhook.
     * While it does, deleting the webhook is refused, even after the webhook is
     * removed from the agent's current configuration.
     */
    older_version_in_use: boolean;
  }
}

export interface ManagedWebhookTestResult {
  /**
   * The test event's `webhook-id` header.
   */
  id: string;

  /**
   * When the delivery attempt started, or null if no attempt was made.
   */
  attempted_at: string | null;

  /**
   * An RFC 3339 / ISO 8601 date-time string with timezone (e.g.
   * `2025-04-16T12:34:56.789Z`).
   */
  created_at: string;

  /**
   * Duration of the delivery attempt in milliseconds, or null if no attempt was
   * made.
   */
  duration_ms: number | null;

  /**
   * Why the delivery attempt failed. Null if delivery succeeded or no attempt was
   * made.
   */
  error: string | null;

  /**
   * The first 1 KiB of the endpoint's response body, or null when it didn't answer.
   */
  response_body: string | null;

  /**
   * `delivered` if the endpoint returned a 2xx status, `failed` otherwise.
   */
  status: 'delivered' | 'failed';

  /**
   * The HTTP status the endpoint answered with, or null when it didn't answer.
   */
  status_code: number | null;

  /**
   * Unique identifier for the webhook
   */
  webhook_id: string;
}

export interface ManagedWebhookCreateResponse {
  /**
   * Unique identifier for the webhook
   */
  id: string;

  /**
   * Agents that use the webhook, in their current configuration or in an older
   * version that still takes calls, and which fields reference it:
   * `event_webhook_id` and `initiation_webhook_id` on managed agents, `webhook_id`
   * on Line SDK agents. Deleting the webhook is refused while a managed agent is
   * listed. Ordered by agent name.
   */
  agents: Array<ManagedWebhookCreateResponse.Agent>;

  /**
   * An RFC 3339 / ISO 8601 date-time string with timezone (e.g.
   * `2025-04-16T12:34:56.789Z`).
   */
  created_at: string;

  /**
   * Whether the webhook is disabled. A disabled webhook receives no requests.
   */
  disabled: boolean;

  /**
   * `true` for a webhook created with the legacy `POST /agents/webhooks` API. A
   * legacy webhook receives the [legacy events](/agents/webhooks#legacy-webhooks)
   * instead of `call_ended`, authenticates with `X-Webhook-Secret`, and can't be a
   * pre-call webhook
   */
  legacy: boolean;

  /**
   * Name shown for the webhook
   */
  name: string | null;

  /**
   * Secret used to [verify webhook signatures](/agents/webhooks#verify-requests). It
   * is only returned when the webhook is created, so store it securely. To change
   * it, create a new webhook and move your agents to it.
   */
  secret: string;

  /**
   * An RFC 3339 / ISO 8601 date-time string with timezone (e.g.
   * `2025-04-16T12:34:56.789Z`).
   */
  updated_at: string;

  /**
   * The configured webhook URL
   */
  url: string;
}

export namespace ManagedWebhookCreateResponse {
  export interface Agent {
    /**
     * Unique identifier for the agent
     */
    id: string;

    /**
     * The fields in the agent's current configuration that use the webhook. Empty when
     * only an older version of the agent that still takes calls uses it.
     */
    fields: Array<'event_webhook_id' | 'initiation_webhook_id' | 'webhook_id'>;

    /**
     * Name of the agent
     */
    name: string;

    /**
     * Whether an older version of the agent that still takes calls uses the webhook.
     * While it does, deleting the webhook is refused, even after the webhook is
     * removed from the agent's current configuration.
     */
    older_version_in_use: boolean;
  }
}

export interface ManagedWebhookListResponse {
  /**
   * The requested page of results
   */
  data: Array<ManagedWebhook>;

  /**
   * Whether more results are available after this page
   */
  has_more: boolean;

  /**
   * An ID to pass as `starting_after` to get the next page of data
   */
  next_page?: string | null;
}

export interface ManagedWebhookCreateParams {
  /**
   * Public HTTPS endpoint on port 443 that receives the webhook's requests. Embedded
   * credentials are not allowed.
   */
  url: string;

  /**
   * Name shown for the webhook. A blank name is stored as `null`.
   */
  name?: string | null;
}

export interface ManagedWebhookUpdateParams {
  /**
   * Whether the webhook is disabled. A disabled webhook receives no requests.
   */
  disabled?: boolean;

  /**
   * Name shown for the webhook. A blank name is stored as `null`.
   */
  name?: string | null;

  /**
   * Public HTTPS endpoint on port 443 that receives the webhook's requests. Embedded
   * credentials are not allowed.
   */
  url?: string;
}

export interface ManagedWebhookListParams {
  /**
   * A cursor for pagination. Pass the ID of the first item from the previous page to
   * fetch the previous page.
   */
  ending_before?: string;

  /**
   * The maximum number of items to return, ranging between 1 and 100
   */
  limit?: number;

  /**
   * A cursor for pagination. Pass the ID of the last item from the previous page to
   * fetch the next page.
   */
  starting_after?: string;
}

export declare namespace ManagedWebhooks {
  export {
    type ManagedWebhook as ManagedWebhook,
    type ManagedWebhookTestResult as ManagedWebhookTestResult,
    type ManagedWebhookCreateResponse as ManagedWebhookCreateResponse,
    type ManagedWebhookListResponse as ManagedWebhookListResponse,
    type ManagedWebhookCreateParams as ManagedWebhookCreateParams,
    type ManagedWebhookUpdateParams as ManagedWebhookUpdateParams,
    type ManagedWebhookListParams as ManagedWebhookListParams,
  };
}
