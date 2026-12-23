/**
 * The router renders a new page a moment after navigate() returns. This lets a
 * link wait until that page is really in the document.
 */
let waiting: (() => void) | undefined;

export function nextArrival() {
  return new Promise<void>((resolve) => {
    waiting = resolve;
    setTimeout(resolve, 600); // same-page links never "arrive"
  });
}

export function arrived() {
  waiting?.();
  waiting = undefined;
}
