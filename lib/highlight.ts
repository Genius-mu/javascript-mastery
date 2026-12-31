export type TokenKind =
  | "comment"
  | "string"
  | "keyword"
  | "literal"
  | "number"
  | "builtin"
  | "call"
  | "plain";

export interface Token {
  kind: TokenKind;
  text: string;
}

const KINDS: TokenKind[] = ["comment", "string", "keyword", "literal", "number", "builtin", "call"];

const PATTERN = new RegExp(
  [
    /(\/\*[\s\S]*?\*\/|\/\/[^\n]*)/,
    /(`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')/,
    /\b(const|let|var|function|return|if|else|for|while|do|async|await|try|catch|class|extends|new|import|export|from|typeof|instanceof|switch|case|default|break|continue|in|of|this|throw|finally|yield|delete|get|set|static)\b/,
    /\b(true|false|null|undefined|NaN|Infinity)\b/,
    /\b(0b[01]+|\d+(?:\.\d+)?)\b/,
    /\b(console|Math|Array|Object|String|Number|Boolean|Promise|JSON|Map|Set|Symbol)\b/,
    /([A-Za-z_$][\w$]*)(?=\s*\()/
  ]
    .map((part) => part.source)
    .join("|"),
  "g"
);

/** Split JavaScript into coloured tokens. Joining every text gives the input back. */
export function tokenize(code: string): Token[] {
  const tokens: Token[] = [];
  let last = 0;
  for (const match of code.matchAll(PATTERN)) {
    if (match.index > last) tokens.push({ kind: "plain", text: code.slice(last, match.index) });
    const group = match.slice(1).findIndex((value) => value !== undefined);
    tokens.push({ kind: KINDS[group], text: match[0] });
    last = match.index + match[0].length;
  }
  if (last < code.length) tokens.push({ kind: "plain", text: code.slice(last) });
  return tokens;
}
