// Ranks documents by the number of query terms they contain, then by length (shorter first).
export function rank(docs, query) {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const score = d => terms.filter(t => d.text.toLowerCase().includes(t)).length;
  return [...docs].sort((a, b) => score(b) - score(a) || a.text.length - b.text.length);
}
