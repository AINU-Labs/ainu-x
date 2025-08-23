import { Agent, Anthropic, Tool } from "@ainulabs/ainu";
import { TwitterApi } from "twitter-api-v2";
import { z } from "zod";
import { sendTweetHandler } from "../services/x";
import { ANTHROPIC_API_KEY } from "../util/constants";
import { system } from "./prompts";

export function createAgent(client: TwitterApi) {
  const provider = new Anthropic({
    apiKey: ANTHROPIC_API_KEY,
  });

  // Here you can also add other tools such as RT, like etc.
  const tweetTool = new Tool("postTweet", {
    description: "Post a tweet on the agents twitter account",
    parameters: z.object({
      tweet: z.string(),
    }),
    handler: sendTweetHandler(client),
  });

  return new Agent({
    provider,
    tools: [tweetTool],
    settings: {
      system,
      temperature: 0.7,
    },
  });
}
