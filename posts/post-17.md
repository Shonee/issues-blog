---
title: "cloudflare使用文档"
slug: "post-17"
issueNumber: 17
summary: "官网地址：https://www.cloudflare.com/zh-cn/ 控制台地址：https://dash.cloudflare.com/ Cloudflare Workers 的免费额度是每天 10 万次请求。对个人项目来说,这个量真的很够用了。 Cloudfla..."
contentType: "guide"
topics: ["cloudflare"]
pinned: false
publishedAt: "2026-02-27T04:54:08Z"
updatedAt: "2026-12-09T09:25:25Z"
seriesPath: ["post-14"]
parentIssueNumber: 14
githubIssueUrl: "https://github.com/Shonee/issues-blog/issues/17"
---

## CloudFlare 介绍
官网地址：https://www.cloudflare.com/zh-cn/
控制台地址：https://dash.cloudflare.com/

### 免费且强大
Cloudflare Workers 的免费额度是每天 10 万次请求。对个人项目来说,这个量真的很够用了。

Cloudflare 在全球有 200 多个数据中心,你的代码会自动部署到这些节点上。用户访问的时候,会自动路由到最近的节点,响应速度特别快。不像传统服务器,你买在哪个地区,其他地区访问就会慢。

还有一个很重要的点:Workers 没有冷启动问题。Serverless 函数（比如 AWS Lambda）如果长时间没请求,下次调用会有几秒的启动延迟。Workers 基本上是毫秒级响应,体验和传统服务器差不多。




## Cloudflare Workers 云函数
跳转文档：https://github.com/Shonee/issues-blog_private/issues/75
