export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function scoreColor(score: number): string {
  if (score >= 80) return "hsl(150, 84%, 48%)";
  if (score >= 60) return "hsl(38, 92%, 58%)";
  return "hsl(350, 89%, 60%)";
}

export function scoreText(score: number | null | undefined): string {
  if (score === null || score === undefined) return "—";
  return `${score}%`;
}