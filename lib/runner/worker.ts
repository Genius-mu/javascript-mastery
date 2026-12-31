import { execute } from "./execute.ts";

self.onmessage = (event: MessageEvent<{ code: string; checks: string[] }>) => {
  self.postMessage(execute(event.data.code, event.data.checks));
};
