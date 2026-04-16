export function getInitials(name: string): string {
  if (!name) return "??";

  const initName = name.trim().toUpperCase();
  const words = initName.split(/\s+/).filter(Boolean);

  if (words.length >= 2) {
    return words[0][0] + words[1][0];
  }

  if (words.length === 1) {
    return words[0].slice(0, 2);
  }

  return "??";
}
