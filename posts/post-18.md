---
title: "Cloudflare Workers"
slug: "post-18"
issueNumber: 18
summary: "Cloudflare Workers 通过标准 fetch API 在全球边缘节点发送 HTTP 请求，利用 async/await 处理异步数据。它支持在函数内调用外部 API、访问地理位置数据 (request.cf)，并能通过 Workers VPC Private ..."
contentType: "guide"
topics: ["cloudflare"]
pinned: false
publishedAt: "2026-02-27T05:09:23Z"
updatedAt: "2026-12-10T02:28:02Z"
seriesPath: ["post-14"]
parentIssueNumber: 14
githubIssueUrl: "https://github.com/Shonee/issues-blog/issues/18"
---

### Cloudflare Workers 介绍
Cloudflare Workers 通过标准 fetch API 在全球边缘节点发送 HTTP 请求，利用 async/await 处理异步数据。它支持在函数内调用外部 API、访问地理位置数据 (request.cf)，并能通过 Workers VPC Private Link 安全地访问私有资源。

### 跨域问题
Cloudflare Workers 本身作为服务端代码执行环境，没有跨域问题；但当前端浏览器通过JS请求 Workers 接口时，如果域名不一致，则会产生跨域问题。Worker 可以在响应中添加 Access-Control-Allow-Origin 等 CORS 头部来解决跨域限制。

### 代理
Workers 常用作代理服务，通过 fetch 请求第三方接口。此时，Workers 会将响应转交给前端，同样需要处理 CORS 头以使浏览器能够正常读取。


### 参考文档
 [Cloudflare Workers 接口服务能力详解-CSDN博客](https://blog.csdn.net/bennny/article/details/156718478) 



### cloudflare 实战项目

---

## Cloudflare Workers 搭建请求代理




### 参考文档
 [Cloudflare 免费搭建 CORS 代理教程，绑定自定义域名零成本实现跨域](https://www.souyunku.com/1001.html) 
 [Cloudflare Workers 部署跨域代理服务 - netnr - 博客园](https://www.cnblogs.com/netnr/p/12054269.html) 
 [零成本搭建跨域代理服务 - Cloudflare Workers实战指南-腾讯云开发者社区-腾讯云](https://cloud.tencent.com/developer/article/2571980) 
 [前端暴露API Key被盗刷？Workers代理5分钟保护密钥，每天10万次免费 · 比邻](https://eastondev.com/blog/zh/posts/dev/20251201-workers-api-proxy/) 
 [使用 CloudFlare Workers 实现 CORS Anywhere | DSRBLOG](https://blog.dsrkafuu.net/post/2020/cloudflare-worker-cors-anywhere/) 
 [(99+ 封私信 / 1 条消息) 关于 Cloudflare R2 的CORS跨域问题的解决方案 - 知乎](https://zhuanlan.zhihu.com/p/1935288955433129125) 
 [前端跨域问题及解决方案 - 七夏浅笑](https://www.julydate.com/post/3278826680/)

<sub>更新于 2026-02-27</sub>

---

## CloudFlare Worker搭建UptimeRobot接口代理


### 参考文档
 [如何使用CloudFlare Worker搭建UptimeRobot接口代理并设置缓存时间 | InsectMk的个人空间](https://insectmk.cn/posts/236f327f/#%E5%89%8D%E8%A8%80)

<sub>更新于 2026-02-27</sub>

---

## Cloudflare Workers 构建免费图床

### 参考文档
 [使用 Cloudflare Workers 构建免费图床：控制 R2 成本并使用缓存 | 空山新雨](https://blog.tbox.fun/2025/2622120444.html)

<sub>更新于 2026-02-27</sub>

---

## Cloudflare Worker 搭建新闻助手


### 参考文档
 [从紧张麻木到闲适摸鱼：我用 Cloudflare Worker 搭建了新闻助手忙忙碌碌的生活里，不妨也停下驻足一眼风景。 - 掘金](https://juejin.cn/post/7496345177130483766)

<sub>更新于 2026-02-27</sub>

---

## Cloudflare (Workers+D1) 开发 AI 彩票助手

### 参考文档
 [零成本全栈实战：Vue3 + Cloudflare (Workers+D1) 开发 AI 彩票助手，并通过 AdSense 实现变现 - 掘金](https://juejin.cn/post/7596187471773909001)

<sub>更新于 2026-02-27</sub>

---

## Cloudflare  Worker 实现域名监控


### 参考文档
- [mangguo02/domain-check: 域名监控：domain-check是基于 Cloudflare Worker 和 Worker KV 构建的域名到期监控仪表盘，支持自动 WHOIS 查询、分组管理、到期提醒、数据导入导出等功能，项目来源青云志博客 https://blog.811520.xyz/post/2025/11/251118-domain-check/](https://github.com/mangguo02/domain-check) 
- [decadefaiz/CF-Domain-AutoCheck: 采用Cloudflare的workers的方式，部署域名监控系统，帮助用户进行域名到期的监控，支持telegram通知，喜欢的话就点个星星吧~~](https://github.com/decadefaiz/CF-Domain-AutoCheck)

<sub>更新于 2026-03-02</sub>

---

### Cloudflare Worker 搭建 Telegram Bot
 [Shonee/cftgsx: 高性能、无状态、开箱即用的Telegram双向消息转发解决方案](https://github.com/Shonee/cftgsx) ，接收用户消息，群发消息等功能

<sub>更新于 2026-03-17</sub>
