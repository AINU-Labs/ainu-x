import { Agent, Anthropic, Tool } from "@ainulabs/ainu";
import { TwitterApi } from "twitter-api-v2";
import { z } from "zod";
import { bonkfunOverview } from "../services/dune";
import { loadMentionsHandler, sendTweetHandler } from "../services/x";
import { ANTHROPIC_API_KEY } from "../util/constants";
import { system } from "./prompts";

export function createAgent(client: TwitterApi) {
  const provider = new Anthropic({
    apiKey: ANTHROPIC_API_KEY,
  });

  const tweetTool = new Tool("postTweet", {
    description: "Post a tweet on the agents twitter account",
    parameters: z.object({
      tweet: z.string(),
    }),
    handler: ({ tweet }) => sendTweetHandler({ client, tweet }),
  });

  const mentionsTool = new Tool("checkMentions", {
    description: "Check mentions for the agents twitter account",
    parameters: z.object({}),
    handler: () => loadMentionsHandler(client),
  });

  const loadBonkOverviewData = new Tool("getBonkfunOverviewData", {
    description: `Get overview metrics of the Bonk.fun platform. This will includes:
      - Total tokens launched
      - Total tokens migrated/bonded/graduated in the last 3 and 7 days
      - Total tokens migrated/graduated/bonded in since the platform launched`,
    parameters: z.object({}),
    handler: () => bonkfunOverview(),
  });

  return new Agent({
    provider,
    tools: [tweetTool, mentionsTool, loadBonkOverviewData],
    settings: {
      system,
      temperature: 0.6,
    },
  });
}
