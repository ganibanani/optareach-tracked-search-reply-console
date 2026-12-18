// This is a wrapper to simplify the ffi usage
import ffi from 'ffi-napi';

const myLibrary = ffi.Library('myLibrary', {
  'myFunction': ['void', []],
});

export default myLibrary;