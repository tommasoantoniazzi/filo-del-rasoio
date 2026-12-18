/** Motion for the two hero headlines. Kept identical to the approved prototype. */
export function heroMotion(split: number) {
  const posProgress = Math.max(0, Math.min(1, (split - 20) / 80));
  const posOpacity = split <= 14 ? 0 : Math.min(1, 0.25 + posProgress * 0.75);
  const posShiftX = -(1 - posProgress) * 20;

  const negProgress = Math.max(0, Math.min(1, (80 - split) / 80));
  const negOpacity = split >= 86 ? 0 : Math.min(1, 0.25 + negProgress * 0.75);
  const negShiftX = (1 - negProgress) * 20;

  return { posProgress, posOpacity, posShiftX, negProgress, negOpacity, negShiftX };
}
