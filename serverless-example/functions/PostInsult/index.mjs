import { insults } from "../../data/index.mjs";
import { sendResponse } from "../../responses/index.mjs";

export async function handler (event) {
  const newInsult = JSON.parse(event.body);
  insults.push(newInsult);
  return sendResponse(201, {
    message : 'Insult added successfully',
    insults
  });
};
