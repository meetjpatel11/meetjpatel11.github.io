import { handlePulseRequest } from '../../worker/pulse.js';

export async function onRequest(context) {
  return handlePulseRequest(context.request);
}
