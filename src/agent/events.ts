import { Agent } from "@ainulabs/ainu";
import { EventEmitter } from "node:stream";
import { TWEET_INTERVAL_MAX, TWEET_INTERVAL_MIN } from "../util/constants";
import { scheduler } from "../util/system";
import { POST_TWEET } from "./prompts";

const eventEmitter = new EventEmitter();

eventEmitter.on("postTweet", postTweetEvent);

export async function postTweetEvent(agent: Agent) {
  // fetch recent tweets the agent put out.
  const recentTweets: string[] = [];

  const { data, error } = await agent.generateText({
    prompt: POST_TWEET,
    maxSteps: 6,
  });

  if (error || !data) {
    console.error("Failed to generate tweet:", error);
    return;
  }

  postTweetScheduler(agent);
}

export async function checkMentions(agent: Agent) {
  const { data, error } = await agent.generateText({
    prompt: POST_TWEET,
    maxSteps: 5, // increase the steps as it needs to think -> load market data -> load mentions -> write tweet
  });

  if (error || !data) {
    console.error("Failed to generate tweet:", error);
    return;
  }

  checkMentionsScheduler(agent);
}

export function checkMentionsScheduler(agent: Agent) {
  scheduler(
    () => eventEmitter.emit("checkMentions", agent),
    TWEET_INTERVAL_MAX,
    TWEET_INTERVAL_MIN
  );
}

export function postTweetScheduler(agent: Agent) {
  scheduler(
    () => eventEmitter.emit("postTweet", agent),
    TWEET_INTERVAL_MAX,
    TWEET_INTERVAL_MIN
  );
}
