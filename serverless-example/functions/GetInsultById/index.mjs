import { insults } from '../../data/index.mjs';
import { sendResponse } from '../../responses/index.mjs';

export async function handler (event) {
  const id = parseInt(event.pathParameters.id);
  const insult = insults.find(i => i.id === id);

  if(insult) {
    return sendResponse(200, insult);
  } else {
    return sendResponse(404, { message : 'No insult found!' });
  }
};
