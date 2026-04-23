export function extractToken(input: string): string | null {
  try {
    const url = new URL(input);
    const parts = url.pathname.split("/");
    return parts[parts.length - 1];
  } catch {
    return input;
  }
}
