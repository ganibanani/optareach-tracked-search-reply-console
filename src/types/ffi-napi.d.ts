declare module 'ffi-napi' {
  export function dlopen<T extends {}>(path: string | null, definitions?: T): any;
}