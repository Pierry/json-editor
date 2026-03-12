export function formatJson(input: string, indent: number): string {
  const parsed = JSON.parse(input);
  return JSON.stringify(parsed, null, indent);
}

export function validateJson(input: string): string | null {
  if (!input.trim()) return null;
  try {
    JSON.parse(input);
    return null;
  } catch (e) {
    return (e as Error).message;
  }
}

export function generateTitle(input: string): string {
  try {
    const parsed = JSON.parse(input);
    if (Array.isArray(parsed)) {
      return `Array [${parsed.length} items]`;
    }
    if (typeof parsed === 'object' && parsed !== null) {
      const keys = Object.keys(parsed).slice(0, 3);
      return keys.join(', ') || 'Empty object';
    }
    return String(parsed).slice(0, 30);
  } catch {
    return 'Untitled';
  }
}

export function generatePreview(input: string, indent: number): string {
  try {
    const formatted = formatJson(input, indent);
    return formatted.slice(0, 120);
  } catch {
    return input.slice(0, 120);
  }
}
