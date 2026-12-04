/** 纯文本摘要不依赖目录数据或详情渲染器。 */
export function clampMetadata(value: string, max = 170): string {
  const text = String(value)
    .replace(/\{c:([^}]+)\}/g, "$1")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`;
}
