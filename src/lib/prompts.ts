/**
 * Prompt builder utility — replaces {{placeholders}} with actual input values.
 */

/**
 * Replaces all {{key}} placeholders in a prompt template
 * with the corresponding values from the inputs object.
 * Unknown placeholders are left as-is for debugging.
 *
 * @param template - The prompt template string with {{key}} placeholders.
 * @param inputs - A key-value map of form input values.
 * @returns The fully-interpolated prompt string.
 */
export function buildPrompt(
  template: string,
  inputs: Record<string, string>
): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_match, key: string) => {
    return Object.prototype.hasOwnProperty.call(inputs, key)
      ? String(inputs[key])
      : `{{${key}}}`;
  });
}
