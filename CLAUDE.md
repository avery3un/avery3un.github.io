# Avery Sun 个人网站 — 工作规则

## 修改与上线
- 平时所有修改只在本地进行，用本地预览给用户看；**不要自动提交（commit）或推送（push）到 GitHub**。
- 只有当用户明确说「上线」或「更新上线」时，才提交并推送到 GitHub（`origin main`，GitHub Pages 自动发布）。
- 推送前先检查：
  - 没有电话号码等隐私信息（邮箱、地址、证件号等也一并检查）；
  - 没有超过 10MB 的文件；
  - 图片和视频都已压缩（原图备份放 `_originals/`，它不会上传）。
- 推送后告诉用户线上网址 https://avery3un.github.io ，以及大概多久生效（通常 1–2 分钟）。

## 草稿开关（config.js）
- `config.js` 里的 friends / viceVersa / tcssa：false = 线上隐藏，本地（localhost）始终全部显示。
- 用户说「把 xx 打开」时：把对应开关改成 true，然后按上面的流程上线。
- 本地预览线上效果：打开 http://localhost:8417/?online ，恢复用 ?online=0。

## 项目说明
- 纯 HTML + CSS + JS，没有构建步骤；文件结构见 README.md。
- 回复用户用中文。
