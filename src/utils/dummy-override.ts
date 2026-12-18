declare module "@types/node/ffi" {
  function dlopen<T extends Record<string, unknown>>(
    path: string | null,
    definitions?: T
  ): any;
}