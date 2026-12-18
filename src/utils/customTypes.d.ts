declare module 'your-ffi-module' {
  export function dlopen<T>(path: string): any;
}