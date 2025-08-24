import { TwitterApi } from "twitter-api-v2";
import {
  authenticateWithPin,
  loadMentionsHandler,
  loadRecentTweets,
} from "../../src/services/x";
describe("X Service", () => {
  let userClient: TwitterApi;

  beforeAll(async () => {
    const result = await authenticateWithPin();

    if (result.client) {
      userClient = result.client;
    } else {
      throw new Error("Failed to authenticate");
    }
  }, 100000);

  it("should send a tweet", async () => {});

  it("should load mentions", async () => {
    const mentions = await loadMentionsHandler(userClient);
    expect(mentions).toBeDefined();
  });

  it("should load recent tweets", async () => {
    const recentTweets = await loadRecentTweets(userClient);
    expect(recentTweets).toBeDefined();
  });
});
