export {};

declare global {
  var lastReq: Map<string, { when: number; ammount: number }>;
}
