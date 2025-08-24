import { DuneClient } from "@duneanalytics/client-sdk";
import { DUNE_API_KEY } from "../util/constants";
const dune = new DuneClient(DUNE_API_KEY);

type BonkOverviewData = {
  graduated_tokens: number;
  launched_tokens: number;
  daily_tx_signers: number;
  date: string;
  cumulative_graduated_tokens: number;
  cumulative_launched_tokens: number;
  cumulative_tx_signers: number;
  graduated_tokens_last_3_days: number;
  graduated_tokens_last_7_days: number;
  launched_tokens_last_3_days: number;
  launched_tokens_last_7_days: number;
};

async function bonkfunOverview(): Promise<BonkOverviewData | undefined> {
  console.log("Loading bonk.fun overview data.");
  const query_result = await dune.getLatestResult({ queryId: 5123675 });

  if (query_result.error) {
    console.error("Error fetching Dune Analytics data:", query_result.error);
    return;
  }
  const rows = query_result.result?.rows;

  if (!rows || rows.length === 0) {
    console.warn("No data found for Dune Analytics query");
    return;
  }

  return rows[0] as BonkOverviewData;
}

export { bonkfunOverview, type BonkOverviewData };
