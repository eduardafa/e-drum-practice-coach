import type { Account } from "./account/account";
import type { SyncStatus } from "./history/useSync";
import { NEW_ADDRESS, movingAdvice } from "./moving";

interface Props {
  account: Account["status"];
  sync: SyncStatus["state"];
  sessions: number;
}

export function MovingNotice({ account, sync, sessions }: Props) {
  return (
    <p className="moving-notice" role="note">
      <strong>
        The app has moved to <a href={NEW_ADDRESS}>{new URL(NEW_ADDRESS).host}</a>.
      </strong>{" "}
      {movingAdvice(account, sync, sessions)}
    </p>
  );
}
