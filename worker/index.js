import { handlePulseRequest } from './pulse.js';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.startsWith('/pulse/')) {
      return handlePulseRequest(request);
    }

    return env.ASSETS.fetch(request);
  },
};
