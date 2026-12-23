import { useState } from "react";
import {
  BedDouble,
  CloudLightning,
  Ellipsis,
  Frown,
  Laugh,
  PartyPopper,
  Trophy,
  Users,
  Zap,
} from "lucide-react";

const REASONS = [
  { name: "impulse", Icon: Zap, colour: "#d6f43c" },
  { name: "happy", Icon: Laugh, colour: "#6fdc4b" },
  { name: "sad", Icon: Frown, colour: "#5fb4e8" },
  { name: "stressed", Icon: CloudLightning, colour: "#a98bff" },
  { name: "bored", Icon: BedDouble, colour: "#ff8a3c" },
  { name: "celebration", Icon: PartyPopper, colour: "#ff6fa3" },
  { name: "reward", Icon: Trophy, colour: "#3fcf8e" },
  { name: "social pressure", Icon: Users, colour: "#a98bff" },
  { name: "other", Icon: Ellipsis, colour: "#c9c9c9" },
];
const FEELINGS = ["Worth it", "Neutral", "Regret", "Forgot about it"];

export function TagPurchase() {
  const [reason, setReason] = useState<string>();
  const [feeling, setFeeling] = useState<string>();
  const picked = REASONS.find((r) => r.name === reason);

  return (
    <div className="tag" data-ui>
      <fieldset>
        <legend>What best describes why you spent?</legend>
        <div className="tag-reasons">
          {REASONS.map(({ name, Icon, colour }) => (
            <label key={name} style={{ color: colour }}>
              <input
                type="radio"
                name="reason"
                checked={reason === name}
                onChange={() => setReason(name)}
              />
              <span>
                <Icon aria-hidden strokeWidth={1.75} />
                {name}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className={reason ? "" : "tag-later"} disabled={!reason}>
        <legend>It’s been 24 hours. How do you feel about it?</legend>
        <div className="tag-feelings">
          {FEELINGS.map((f) => (
            <label key={f}>
              <input
                type="radio"
                name="feeling"
                checked={feeling === f}
                onChange={() => setFeeling(f)}
              />
              <span>{f}</span>
            </label>
          ))}
        </div>
        <p className="tag-result" role="status">
          {picked && feeling ? (
            <>
              Bought: <b style={{ color: picked.colour }}>{picked.name}</b>. A day later:{" "}
              <b>{feeling.toLowerCase()}</b>. A few weeks of these and Reflect can show you
              the pattern.
            </>
          ) : reason ? (
            "Now jump ahead a day."
          ) : (
            "Pick a reason first."
          )}
        </p>
      </fieldset>
    </div>
  );
}
