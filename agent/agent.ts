import { createAzure } from "@ai-sdk/azure";
import { defineAgent } from "eve";

const azure = createAzure({
  resourceName: process.env.AZURE_OPENAI_RESOURCE_NAME,
  apiKey: process.env.AZURE_OPENAI_API_KEY,
  apiVersion: process.env.AZURE_OPENAI_API_VERSION,
});

export default defineAgent({
  model: azure(process.env.AZURE_OPENAI_DEPLOYMENT ?? "gpt-4o"),
});
