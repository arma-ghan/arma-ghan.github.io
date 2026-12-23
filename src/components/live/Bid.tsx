import { useEffect, useState } from "react";

const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const RAISES = [500, 1000, 2500];
const LIMIT = 32000; // where the other bidder gives up

export function Bid() {
  const [price, setPrice] = useState(25000);
  const [raise, setRaise] = useState(500);
  const [state, setState] = useState<"open" | "leading" | "outbid" | "won">("open");

  // Someone else wants the jacket too, up to a point.
  useEffect(() => {
    if (state !== "leading") return;
    const t = setTimeout(() => {
      if (price >= LIMIT) return setState("won");
      setPrice((p) => p + 500);
      setState("outbid");
    }, 2200);
    return () => clearTimeout(t);
  }, [state, price]);

  const say = {
    open: "Nobody has raised it today.",
    leading: "You have the highest bid.",
    outbid: "Someone just outbid you.",
    won: "It’s yours. Time to message the seller.",
  }[state];

  return (
    <div className="bid" data-ui>
      <div className="bid-jacket">
        <img
          src="/projects/furugiya/02-home-deal-of-the-day.webp"
          alt="Furugiya's deal of the day: an embroidered vintage jacket"
          width={2000}
          height={1125}
          loading="lazy"
        />
      </div>
      <div className="bid-panel">
        <p>{state === "won" ? "Winning bid" : "Current highest bid"}</p>
        <p className="bid-price" key={price}>
          {rupees(price)}
        </p>
        <p className="bid-say" role="status">
          {say}
        </p>
        {state === "won" ? (
          <button
            type="button"
            className="button"
            onClick={() => {
              setPrice(25000);
              setState("open");
            }}
          >
            Start again
          </button>
        ) : (
          <>
            <fieldset>
              <legend>Raise by</legend>
              {RAISES.map((r) => (
                <label key={r}>
                  <input
                    type="radio"
                    name="raise"
                    checked={raise === r}
                    onChange={() => setRaise(r)}
                  />
                  <span>{rupees(r)}</span>
                </label>
              ))}
            </fieldset>
            <button
              type="button"
              className="button"
              aria-disabled={state === "leading"}
              onClick={() => {
                if (state === "leading") return;
                setPrice(price + raise);
                setState("leading");
              }}
            >
              Bid {rupees(price + raise)}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
