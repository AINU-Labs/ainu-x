import { input } from "@inquirer/prompts";
import { TwitterApi } from "twitter-api-v2";
import { X_CONSUMER_KEY, X_CONSUMER_SECRET } from "../util/constants";

// OAuth 1.0a Pin based authentication
export async function authenticateWithPin() {
  const client = new TwitterApi({
    appKey: X_CONSUMER_KEY,
    appSecret: X_CONSUMER_SECRET,
  });

  const authLink = await client.generateAuthLink();

  const { url, oauth_token_secret, oauth_token } = authLink;

  console.log(`Please visit this URL to authorize the app: ${url}`);

  const oauth_verifier = await input({
    message: "Please enter the verification code:",
  }).catch(() => console.error("Failed to get OAuth verifier"));

  if (!oauth_token || !oauth_verifier) {
    throw new Error("Missing OAuth token or verifier");
  }

  const authedClient = new TwitterApi({
    appKey: X_CONSUMER_KEY,
    appSecret: X_CONSUMER_SECRET,
    accessToken: oauth_token,
    accessSecret: oauth_token_secret,
  });

  const user = await authedClient.login(oauth_verifier);

  return user;
}

export async function sendTweetHandler({
  client,
  tweet,
}: {
  client: TwitterApi;
  tweet: string;
}) {
  try {
    console.log("Sending tweet:", tweet);

    const response = await client.v2.tweet(tweet);

    console.dir(response, { depth: null });
  } catch (error) {
    console.error("Failed to send tweet:", error);
  }
}

export async function loadMentionsHandler(client: TwitterApi) {
  try {
    console.log("Loading users mentions");
    const user = await client.currentUser();

    const mentions = await client.v2.userMentionTimeline(`${user.id}`, {
      expansions: ["author_id"],
    });

    if (mentions.errors) {
      throw new Error(`Failed to load mentions: ${mentions.errors}`);
    }

    console.dir(mentions.tweets[0], { depth: null });
    return mentions.tweets;
  } catch (error) {
    console.error(error);
  }
}

// Returns a list of the agents most recent tweets
export async function loadRecentTweets(client: TwitterApi) {
  try {
    console.log("Loading users recent tweets.");
    const user = await client.currentUser();

    const tweets = await client.v2.userTimeline(`${user.id}`);

    if (tweets.errors) {
      throw new Error(`Failed to load recent tweets: ${tweets.errors}`);
    }

    console.dir(tweets.tweets[0], { depth: null });

    return tweets.tweets.map((t) => t.text);
  } catch (error) {
    console.error(error);
  }
}
