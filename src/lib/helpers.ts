if (!globalThis.lastReq) {
  globalThis.lastReq = new Map<string, { when: number; ammount: number }>();
}

export const lastReq = globalThis.lastReq;
