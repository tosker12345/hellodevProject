
import { endpoint, internal } from "akanjs/signal";

import * as srv from "../srv";

export class DevappInternal extends internal(srv.devapp, () => ({})) {}

export class DevappEndpoint extends endpoint(srv.devapp, () => ({})) {}
  