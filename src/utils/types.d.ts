declare module 'ffi-napi' {
  export function dlopen<T>(path: string | null): any;
}