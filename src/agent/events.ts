import { Agent } from "@ainulabs/ainu";
import { EventEmitter } from "node:stream";
import { TWEET_INTERVAL_MAX, TWEET_INTERVAL_MIN } from "../util/constants";
import { POST_TWEET } from "./prompts";

const eventEmitter = new EventEmitter();

eventEmitter.on("postTweet", postTweetEvent);

export async function postTweetEvent(agent: Agent) {
  // fetch recent tweets the agent put out.
  const recentTweets: string[] = [];

  const { data, error } = await agent.generateText({
    prompt: POST_TWEET,
    maxSteps: 2,
  });

  if (error || !data) {
    console.error("Failed to generate tweet:", error);
    return;
  }

  scheduleXPost(agent);
}

export function scheduleXPost(agent: Agent) {
  const tweetInterval =
    Math.floor(Math.random() * (TWEET_INTERVAL_MAX - TWEET_INTERVAL_MIN + 1)) +
    TWEET_INTERVAL_MIN;

  setTimeout(() => {
    eventEmitter.emit("postTweet", agent);
  }, tweetInterval);
}
