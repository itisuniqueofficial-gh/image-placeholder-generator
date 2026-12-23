import { handleRequest } from './router.js';
import { textResponse } from './utils/http.js';

export default {
  async fetch(request) {
    try {
      return await handleRequest(request);
    } catch (err) {
      console.error('Unhandled error:', err && err.stack ? err.stack : err);
      return textResponse('Internal Server Error', { status: 500, cacheControl: 'no-store' });
    }
  },
};
