import { rory } from "../content";

export function CallBar() {
  return (
    <a className="callbar" href={rory.phoneHref}>
      Call Rory · {rory.phoneDisplay}
    </a>
  );
}
