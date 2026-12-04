/** 返回列表只同步恢复最近可见的一屏，避免历史浏览量决定单帧工作量。 */
export function createPreviewResumeCache(limit = 12) {
  const visible = new Set<string>();
  return {
    has: (id: string) => visible.has(id),
    update(id: string, isVisible: boolean) {
      visible.delete(id);
      if (!isVisible) return;
      visible.add(id);
      while (visible.size > limit) {
        const oldest = visible.values().next().value;
        if (oldest === undefined) break;
        visible.delete(oldest);
      }
    },
  };
}
