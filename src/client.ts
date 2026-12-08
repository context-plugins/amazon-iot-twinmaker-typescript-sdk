import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Operations } from "./resources/operations.js";
import { PricingplanApi } from "./resources/pricingplan-api.js";
import { Queries } from "./resources/queries.js";
import { SyncJobs } from "./resources/sync-jobs.js";
import { TagsList } from "./resources/tags-list.js";
import { Tags } from "./resources/tags.js";
import { WorkspacesList } from "./resources/workspaces-list.js";
import { Workspaces } from "./resources/workspaces.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWS IoT TwinMaker. 6 operation(s).
 */
export class AmazonIotTwinmakerClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #operations?: Operations;
  #pricingplanApi?: PricingplanApi;
  #queries?: Queries;
  #syncJobs?: SyncJobs;
  #tags?: Tags;
  #tagsList?: TagsList;
  #workspaces?: Workspaces;
  #workspacesList?: WorkspacesList;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_IOT_TWINMAKER_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonIotTwinmakerClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get pricingplanApi(): PricingplanApi {
    return (this.#pricingplanApi ??= new PricingplanApi(this.#rawClient, this.#servers, this.#auth));
  }

  get queries(): Queries {
    return (this.#queries ??= new Queries(this.#rawClient, this.#servers, this.#auth));
  }

  get syncJobs(): SyncJobs {
    return (this.#syncJobs ??= new SyncJobs(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }

  get tagsList(): TagsList {
    return (this.#tagsList ??= new TagsList(this.#rawClient, this.#servers, this.#auth));
  }

  get workspaces(): Workspaces {
    return (this.#workspaces ??= new Workspaces(this.#rawClient, this.#servers, this.#auth));
  }

  get workspacesList(): WorkspacesList {
    return (this.#workspacesList ??= new WorkspacesList(this.#rawClient, this.#servers, this.#auth));
  }
}
