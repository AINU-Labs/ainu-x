import { Agent } from "@ainulabs/ainu";
import { createAgent } from "../../src/agent/agent";
import { authenticateWithPin } from "../../src/services/x";

describe("Agent", () => {
  let agent: Agent;

  beforeAll(async () => {
    const { client } = await authenticateWithPin();
    agent = createAgent(client);
  }, 100000);

  it("should test bonkfunOverview", async () => {
    const test = await agent.generateText({
      prompt: "How man tokens graduated this week?",
      maxSteps: 2,
    });

    console.log(test.data?.text);
  });
});
