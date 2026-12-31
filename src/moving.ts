import type { Account } from "./account/account";
import type { SyncStatus } from "./history/useSync";

export const NEW_ADDRESS = "https://drums.eduardafranca.dev";
const OLD_HOST = "e-drum-practice-coach.eduardafa.workers.dev";

export const onOldAddress = () => window.location.hostname === OLD_HOST;

/** What a drummer should do on the old address so their history isn't left behind. */
export function movingAdvice(account: Account["status"], sync: SyncStatus["state"], sessions: number): string {
  const setUpAgain = "You'll set up your kit, preferences and songs again there.";
  if (sessions === 0) return "Anything you set up here needs setting up again there.";
  if (account === "loading") return "Checking whether your history is synced…";
  if (account === "signed-out") return `To take your practice history with you, sign in here first, then sign in there. ${setUpAgain}`;
  if (account === "unavailable") return "Your practice history is only in this browser, and signing in isn't available right now. Try again later to take it with you.";
  if (sync === "synced") return `Your practice history is synced. Sign in there to see it. ${setUpAgain}`;
  if (sync === "full") return "Your synced history is full, so your newest sessions will stay on this address.";
  return "Your practice history hasn't finished syncing. Wait until it has before you go.";
}
