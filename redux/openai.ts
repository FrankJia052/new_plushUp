const Configuration = require('openai');
const OpenAIApi = require('openai');
const configuration = new Configuration({
  organization: process.env.ORGANIZATION ?? '',
  apiKey: process.env.OPEN_AI_API_KEY ?? '',
  dangerouslyAllowBrowser: true
});
export const openai = new OpenAIApi({
  organization: process.env.ORGANIZATION ?? '',
  apiKey: process.env.OPEN_AI_API_KEY ?? '',
  dangerouslyAllowBrowser: true
});
