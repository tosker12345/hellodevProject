
import { serviceDictionary } from "akanjs/dictionary";

import type { DevappEndpoint } from "./devapp.signal";

export const dictionary = serviceDictionary(["en", "ko"])
  .endpoint<DevappEndpoint>((fn) => ({}))
  .translate({});
