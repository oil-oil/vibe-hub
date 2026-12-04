## Change Type / 改动类型

- [ ] Term content or visual / 术语内容或图解
- [ ] Practice questions / 练习题
- [ ] Engineering, styles, or CI / 工程、样式或构建
- [ ] Documentation / 文档

## Scope & Summary / 改动范围与说明

- Target term ID / route / files (目标词条 ID / 路由 / 文件):
- Summary of changes (改动摘要):
- Out of scope (明确未改动或留待后续的部分):

## Verification / 验收检查

- [ ] `pnpm run check:pr`
- [ ] `pnpm run validate:term <id>` for changed terms / 已对改动的词条运行单条校验
- [ ] Checked both Chinese and English routes (已核对中英文内容)
- [ ] Checked desktop and mobile layouts, plus interactive states if UI changed (已核对桌面与移动端及交互状态)
- [ ] If a new term was added on Linux without TTS audio, noted here for maintainer audio generation (如在 Linux 新增词条且未生成发音音频，请在此注明以便维护者合入前补齐)
