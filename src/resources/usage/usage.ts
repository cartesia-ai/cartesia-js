// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as AgentsAPI from './agents';
import { AgentRetrieveParams, AgentRetrieveResponse, Agents } from './agents';
import * as ConcurrencyAPI from './concurrency';
import { Concurrency, ConcurrencyRetrieveParams, ConcurrencyRetrieveResponse } from './concurrency';
import * as CreditsAPI from './credits';
import { CreditRetrieveParams, CreditRetrieveResponse, Credits } from './credits';

export class Usage extends APIResource {
  agents: AgentsAPI.Agents = new AgentsAPI.Agents(this._client);
  credits: CreditsAPI.Credits = new CreditsAPI.Credits(this._client);
  concurrency: ConcurrencyAPI.Concurrency = new ConcurrencyAPI.Concurrency(this._client);
}

Usage.Agents = Agents;
Usage.Credits = Credits;
Usage.Concurrency = Concurrency;

export declare namespace Usage {
  export {
    Agents as Agents,
    type AgentRetrieveResponse as AgentRetrieveResponse,
    type AgentRetrieveParams as AgentRetrieveParams,
  };

  export {
    Credits as Credits,
    type CreditRetrieveResponse as CreditRetrieveResponse,
    type CreditRetrieveParams as CreditRetrieveParams,
  };

  export {
    Concurrency as Concurrency,
    type ConcurrencyRetrieveResponse as ConcurrencyRetrieveResponse,
    type ConcurrencyRetrieveParams as ConcurrencyRetrieveParams,
  };
}
