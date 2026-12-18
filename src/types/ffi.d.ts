declare module 'ffi-napi' {
  export function dlopen<T extends FunctionDefinitions>(path: string | null, definitions?: T): DynamicLibraryResult<T>;
}