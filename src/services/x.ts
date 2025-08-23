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

export function sendTweetHandler(client: TwitterApi) {
  return async ({ tweet }: { tweet: string }) => {
    try {
      console.log("Sending tweet:", tweet);

      const response = await client.v2.tweet(tweet);

      console.dir(response, { depth: null });
    } catch (error) {
      console.error("Failed to send tweet:", error);
    }
  };
}
