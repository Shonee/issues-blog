---
title: "基于 GitHub Issues 三仓解耦架构的个人博客"
slug: "welcome-to-issues-blog"
issueNumber: 1
summary: "记录本博客如何通过私有 CMS 总控台、脱敏发布闸门、公开内容仓与 Astro/Next.js 一源双端实现低维护、极简阅读体验。"
contentType: "post"
topics: ["blog", "github"]
pinned: true
publishedAt: "2026-12-09T08:00:00.000Z"
updatedAt: "2026-12-09T08:00:00.000Z"
githubIssueUrl: "https://github.com/Shonee/issues-blog/issues/1"
---

这是一篇由初始化脚手架生成的示例文章。当你首次在私有仓库 `Shonee/issues-blog-cms` 为文章打上 `status:published` 并运行发布流水线后，本仓库的 `manifest.json`、`posts/*.md`、`feed.xml` 与 `README.md` 将会被自动覆盖更新。

## 架构特点

- **私有草稿完全隔离**：日常在 `issues-blog-cms` 或本地 Obsidian 写作，未发布前不暴露任何草稿与编辑历史。
- **自动脱敏与图床防失效**：发布闸门在写入公开仓前自动拦截敏感密钥与内网链接，并将私有图片转存到永久图床。
- **一源双端展示**：Astro（Cloudflare Pages）提供极简静态阅读与 Pagefind 全文搜索，Next.js（Vercel）提供秒级 ISR 与动态扩展能力。
- **评论三端实时互通**：通过 `issue-number` 精确绑定公开仓 Issues，GitHub、Astro 与 Next.js 三处评论实时同步。
