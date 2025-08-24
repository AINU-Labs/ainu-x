import "dotenv/config";
import { createAgent } from "./agent/agent";
import { checkMentionsScheduler, postTweetScheduler } from "./agent/events";
import { authenticateWithPin } from "./services/x";

async function main() {
  const user = await authenticateWithPin();

  const agent = createAgent(user.client);

  console.log("Starting agent schedulers");
  postTweetScheduler(agent);
  checkMentionsScheduler(agent);
}

main();
