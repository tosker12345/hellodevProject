
import { serve } from "akanjs/service";

export class DevappService extends serve("devapp" as const, { serverMode: "batch" }, () => ({})) {}
