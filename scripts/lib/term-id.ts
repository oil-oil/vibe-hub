const TERM_ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const WINDOWS_DEVICE_NAME = /^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])$/;

export function isTermId(value: unknown): value is string {
  return (
    typeof value === "string" && TERM_ID_PATTERN.test(value) && !WINDOWS_DEVICE_NAME.test(value)
  );
}
