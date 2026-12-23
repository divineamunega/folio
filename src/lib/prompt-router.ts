/**
 * A toy version of the router from the "AI Routers Explained" talk: strip
 * private details, classify what is left, pick a model. Rules only, no network.
 * Shared by the server render and the browser.
 */

export type RouteId = "code" | "maths" | "chat";

export type Segment =
  | { kind: "text"; value: string }
  | { kind: "removed"; value: string };

export interface Routed {
  /** The prompt as the model would see it. */
  segments: Segment[];
  route: RouteId;
  reason: string;
}

// Order matters: a card number would otherwise read as a phone number.
const PRIVATE: [label: string, pattern: string][] = [
  ["key", String.raw`\b(?:sk|pk|ghp)[-_][\w-]{8,}`],
  ["email", String.raw`[\w.+-]+@[\w-]+(?:\.[\w-]+)+`],
  ["card", String.raw`\b\d(?:[ -]?\d){12,18}\b`],
  ["phone", String.raw`\+?\b\d(?:[ -]?\d){9,12}\b`],
];
const PRIVATE_PATTERN = PRIVATE.map(([, pattern]) => `(${pattern})`).join("|");

const CODE =
  /\b(?:typescript|javascript|python|rust|sql|css|html|react|regex|code|function|bug|debug|compile|async|api|endpoint|stack trace)\b|=>|[{};]/i;
const MATHS =
  /\b(?:solve|equation|integral|derivative|percent|percentage|average|probability|calculate|multiply|square root)\b|\d[\d,.]*\s*%|\d[\d,.]*\s*[-+*/×÷^=]\s*\d[\d,.]*/i;

export function routePrompt(prompt: string): Routed {
  const segments: Segment[] = [];
  let end = 0;
  for (const match of prompt.matchAll(new RegExp(PRIVATE_PATTERN, "gi"))) {
    if (match.index > end) {
      segments.push({ kind: "text", value: prompt.slice(end, match.index) });
    }
    const group = match.slice(1).findIndex((value) => value !== undefined);
    segments.push({ kind: "removed", value: PRIVATE[group][0] });
    end = match.index + match[0].length;
  }
  if (end < prompt.length) {
    segments.push({ kind: "text", value: prompt.slice(end) });
  }

  // Classify only what the model would see.
  const visible = segments
    .map((segment) => (segment.kind === "text" ? segment.value : " "))
    .join("");
  const code = visible.match(CODE);
  if (code) return { segments, route: "code", reason: `Spotted “${code[0]}”` };
  const maths = visible.match(MATHS);
  if (maths) {
    return { segments, route: "maths", reason: `Spotted “${maths[0]}”` };
  }
  return {
    segments,
    route: "chat",
    reason: "Nothing special, so keep it cheap",
  };
}
