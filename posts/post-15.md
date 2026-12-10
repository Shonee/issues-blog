---
title: "Cloudflare Pages 自动化部署 Github 项目"
slug: "post-15"
issueNumber: 15
summary: "通过 Cloudflare Pages，你可以快速将 Github 上的前端静态项目免费部署到 Cloudflare 的全球 CDN 节点，享受极速加载体验。 1. 进入 Cloudflare 面板，点击按图示进入 Workers 和 Pages 面板，点击右上角 Add，..."
contentType: "guide"
topics: ["cloudflare"]
pinned: false
publishedAt: "2025-12-09T05:09:15Z"
updatedAt: "2026-12-09T09:24:58Z"
seriesPath: ["post-14"]
parentIssueNumber: 14
githubIssueUrl: "https://github.com/Shonee/issues-blog/issues/15"
---

### 介绍
通过 Cloudflare Pages，你可以快速将 Github 上的前端静态项目免费部署到 Cloudflare 的全球 CDN 节点，享受极速加载体验。


### 🚀 部署项目（自动更新部署）
1. 进入 Cloudflare 面板，点击按图示进入 Workers 和 Pages 面板，点击右上角 Add，选择 Pages
2. 选择 “连接到 Git”。
3. 通过 Github 账号授权🔑后进入 Github 个人设置界面。你可以选择授权所有项目给 Cloudflare，或者选择部分授权。我这里选择部分授权，然后选择你要授权的项目就可以。
4. 授权项目之后回到 Cloudflare 可以看到刚刚授权了的项目，选择一个你要部署的项目，点击 “开始设置”。
5. 部署静态页面，一般设置部署分支、构建命令、构建输出目录就可以。点击“保存并部署”。
6. Cloudflare 开始部署，等待几分钟即可部署完成。
7. 部署完成后可看到 Cloudflare 生成给我们的域名，点击就可以访问了🎉。
8. 
当你下次再推送代码到 Github 的时候会触发 Cloudflare Pages 自动部署，真的非常方便 ❤️。

### 🌐 自定义域名
1. 进入项目，点击 “自定义域”。
2. 输入你的域名，点击“继续”➡️。
3. 如果你的域名还没有接入 Cloudflare，会看到以下界面，点击 “开始DNS转移”。然后按照《Cloudflare 简易接入指南》进行接入。
4.
