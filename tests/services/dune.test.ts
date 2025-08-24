import { bonkfunOverview } from "../../src/services/dune";

describe("Dune Analytics", () => {
  it("should return the bonkfun overview", async () => {
    const result = await bonkfunOverview();
    expect(result).toBeDefined();
    expect(result).toHaveProperty("graduated_tokens");
    expect(result).toHaveProperty("launched_tokens");
    expect(result).toHaveProperty("daily_tx_signers");
    expect(result).toHaveProperty("date");
    expect(result).toHaveProperty("cumulative_graduated_tokens");
    expect(result).toHaveProperty("cumulative_launched_tokens");
    expect(result).toHaveProperty("cumulative_tx_signers");
    expect(result).toHaveProperty("graduated_tokens_last_3_days");
    expect(result).toHaveProperty("graduated_tokens_last_7_days");
    expect(result).toHaveProperty("launched_tokens_last_3_days");
    expect(result).toHaveProperty("launched_tokens_last_7_days");
  });
});
