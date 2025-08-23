import "dotenv/config";
import { createAgent } from "./agent/agent";
import { scheduleXPost } from "./agent/events";
import { authenticateWithPin } from "./services/x";

async function main() {
  const user = await authenticateWithPin();

  const agent = createAgent(user.client);
  // Math.floor(Math.random() * (max - min + 1)) + min;

  // Start the first tweet after 10 seconds
  scheduleXPost(agent);
}

main();
