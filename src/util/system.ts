export async function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function scheduler(handler: () => void, max = 1, min = 0) {
  const tweetInterval = Math.floor(Math.random() * (max - min + 1)) + min;

  setTimeout(handler, tweetInterval);
}
