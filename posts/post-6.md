---
title: "Github 文件 CDN 地址"
slug: "post-6"
issueNumber: 6
summary: "使用 jsDeliver，一个可以让你将任何 GitHub 存储库变成 CDN 的服务，不仅如此 jsDelivr 还支持 NPM 和 WordPress。 格式：https://cdn.jsdelivr.net/gh/{username}/{repo}/{path} Gi..."
contentType: "guide"
topics: ["github"]
pinned: false
publishedAt: "2025-10-08T03:17:21Z"
updatedAt: "2026-12-09T09:23:27Z"
seriesPath: ["post-13"]
parentIssueNumber: 13
githubIssueUrl: "https://github.com/Shonee/issues-blog/issues/6"
---

### Github 仓库文件 CDN 地址
使用 jsDeliver，一个可以让你将任何 GitHub 存储库变成 CDN 的服务，不仅如此 jsDelivr 还支持 NPM 和 WordPress。
格式：https://cdn.jsdelivr.net/gh/{username}/{repo}/{path}

Github 仓库：https://github.com/Shonee/imageBed
文件地址：https://github.com/Shonee/imageBed/blob/master/halo/20240214150942278.png
CDN 地址：https://cdn.jsdelivr.net/gh/Shonee/imageBed/halo/20240214150942278.png

#### 前端页面引入地址
```
<!DOCTYPE html>
<html lang="en-us">
  <head>
    <meta charset="utf-8" />
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/1506085843/fillDiff@master/src/main/resources/css/diff2html.min.css" />
  </head>
  <body>
    <div>hello</div>
  </body>
</html>
```


### 参考文档
 [将任何 GitHub 存储库变成 CDN_github修改仓库为cdn能访问到-CSDN博客](https://blog.csdn.net/qq_33697094/article/details/125220210)
