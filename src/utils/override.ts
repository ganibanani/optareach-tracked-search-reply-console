/*
 * This file overrides the types defined in external libraries for specific methods.
 */

declare module '@types/node/ffi' {
  function dlopen<T extends FunctionDefinitions = {}>(
    path: string | null,
    definitions?: T
  ): DynamicLibraryResult<T>;
}