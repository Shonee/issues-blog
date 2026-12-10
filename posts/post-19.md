---
title: "VitePress"
slug: "post-19"
issueNumber: 19
summary: "VitePress 是一个由 Vite 和 Vue 驱动的静态站点生成器，只需几分钟就可以将 Markdown 变成优雅的文档。 - 官网地址：https://vitepress.dev/zh/ - 开源地址：https://github.com/vuejs/vitepre..."
contentType: "guide"
topics: ["blog"]
pinned: false
publishedAt: "2026-03-01T00:21:37Z"
updatedAt: "2026-12-09T09:25:29Z"
seriesPath: ["post-16"]
parentIssueNumber: 16
githubIssueUrl: "https://github.com/Shonee/issues-blog/issues/19"
---

## VitePress
### 基础信息
VitePress 是一个由 Vite 和 Vue 驱动的静态站点生成器，只需几分钟就可以将 Markdown 变成优雅的文档。

- 官网地址：https://vitepress.dev/zh/
- 开源地址：https://github.com/vuejs/vitepress
- 官方文档： [快速开始 | VitePress](https://vitepress.dev/zh/guide/getting-started) 


### public 根目录设置
默认情况下，我们假设站点将部署在域名 (/) 的根路径上。如果站点在子路径中提供服务，例如 https://mywebsite.com/blog/，则需要在 VitePress 配置中将 base 选项设置为 '/blog/'。

例：如果你使用的是 Github（或 GitLab）页面并部署到 user.github.io/repo/，请将 base 设置为 /repo/。


### config.mts 配置
```mts
export default {
    title: '码路芽子', // 博客的标题
    description: 'mlyz 的个人博客', // 博客的介绍
    base: '/blog/', // 如果想用 https://mlyz.wdy.github.io/blog/ 访问，那么这句话必填
    themeConfig: {
        logo: "/images/logo.png", // 页面上显示的logo
        nav: [ // 页面右上角的导航
            { text: "vue", link: "/articles/vue/上传素材到COS" },
            { text: "uniapp", link: "/articles/uniapp/一键登录" },
            {
                text: '博客文档',
                items: [ // 可以配置成下拉
                    { text: 'JavaScript 核心系列', link: '/articles/javaScript-core/构造函数、原型、原型链' },
                    { text: 'Vue 三方组件库', link: '/articles/libs/VForm3低代码初体验' },
                    { text: '其他', link: '/articles/other/nvm管理node' },
                ]
            }
        ],
        sidebar: { // 侧边栏，可以分组
            "/articles/vue/": [
                {
                    text: "基础",
                    items: [
                    ],
                },
                {
                    text: "代码段",
                    items: [
                        {
                            text: "上传素材到COS",
                            link: "/articles/vue/上传素材到COS",
                        },
                        {
                            text: "文件下载",
                            link: "/articles/vue/文件下载",
                        },
                    ],
                },
            ],
            "/articles/uniapp/": [
                {
                    text: "基础",
                    items: [
                    ],
                },
                {
                    text: "代码段",
                    items: [
                        {
                            text: "一键登录",
                            link: "/articles/uniapp/一键登录",
                        }
                    ],
                },
            ],
            "/articles/javaScript-core/": [
                {
                    text: "基础",
                    items: [
                    {
                        text: "1. 构造函数、原型、原型链",
                        link: "/articles/javaScript-core/构造函数、原型、原型链",
                    },
                    {
                        text: "2. 执行上下文和执行上下文栈",
                        link: "/articles/javaScript-core/执行上下文和执行上下文栈",
                    },
                    {
                        text: "3. this的指向",
                        link: "/articles/javaScript-core/this的指向",
                    },
                    ],
                },
                {
                    text: "进阶",
                    items: [
                    {
                        text: "xx",
                        link: "/xx",
                    },
                    ],
                },
            ],
            "/articles/libs/": [
                {
                    items: [
                    {
                        text: "1. VForm3低代码初体验",
                        link: "/articles/libs/VForm3低代码初体验",
                    },
                    ],
                }
            ],
        },
        socialLinks: [{ icon: "github", link: "https://github.com/mlyz-wdy" }], // 可以连接到 github
    },
}
```

---

### VitePress 项目应用
#### 我的
-  [Shonee/VitePressDemo](https://github.com/Shonee/VitePressDemo) 
- https://github.com/Shonee/ai-blog-data

#### 开源项目
-  [msyuan/vitePress-project: 基于vitePress搭建的个人轻型博客项目，从零开始详解搭建过程](https://github.com/msyuan/vitePress-project)   
    - 预览：https://msyuan.github.io/vitePress-project/
-  [jzplp/jzplp.github.io: 我的个人博客 https://jzplp.github.io/](https://github.com/jzplp/jzplp.github.io)   
    - 预览：https://jzplp.github.io/

### 相关项目资源
- github vitepress topic：https://github.com/topics/vitepress


### vitepress 主题
- [Kele-Bingtang/vitepress-theme-teek: ✨一个轻量、简洁高效、灵活配置、易于扩展的 VitePress 主题](https://github.com/Kele-Bingtang/vitepress-theme-teek) 



### 参考文档
-  [使用VitePress和Github搭建个人博客网站，可以自动构建和发布使用VitePress和Github搭建个人博客 - 掘金](https://juejin.cn/post/7235513984555384892) 
-  [Kele-Bingtang/vitepress-theme-teek: ✨一个轻量、简洁高效、灵活配置、易于扩展的 VitePress 主题](https://github.com/Kele-Bingtang/vitepress-theme-teek) 
- [告别传统博客模式，VitePress 让笔记自动生成博客-CSDN博客](https://blog.csdn.net/caspar_notes/article/details/139055060) 
-  [玩转 vitepress | Justin3go](https://justin3go.com/posts/2022/05/06%E7%8E%A9%E8%BD%ACvitepress) 
- [🌟 Vitepress 侧边栏自动生成，让你更专注写作Vitepress 有个痛点，无法根据目录自动生成侧边栏。每次新 - 掘金](https://juejin.cn/post/7227358177489961018) 
-  [VitePress侧边栏自动生成实现 | 赵英杰的博客](https://yingjiezhao.com/zh/articles/vitepress-sidebar-auto-generation/) 
-  [VitePress 自动生成侧边栏、部署 - 哔哩哔哩](https://www.bilibili.com/read/cv27621286/?opus_fallback=1)

<sub>更新于 2026-03-01</sub>

---

##  VitePress 博客部署到 Github Pages
### 手动部署
>  [快速开始 | VitePress](https://vitepress.dev/zh/guide/getting-started) 

#### 初始化
vitepress 初始化
```bash
# 使用 npm 本地初始化 vitepress
npm init
npm add -D vitepress
npx vitepress init
```

初始化完成后 vitepress 目录结构
```txt
├─ docs
│  ├─ .vitepress
│  │  └─ config.js // 配置文件
│  ├─ public // 这里可以放入全局文件内容，打包后原样复制到dist
│  ├─ api-examples.md
│  ├─ markdown-examples.md
│  └─ index.md
└─ package.json
```

本地运行
```bash
# 本地启动运行 vitepress
npm run docs:dev
```
开发服务默认运行在 http://localhost:5173 上，在浏览器中访问 URL 以查看新站点的运行情况吧！


手动部署到 Github Pages，需要先 yarn docs:build，再将打包好的内容推送到 github 仓库的 gh_pages 分支上，然后再基于 github pages 部署，非常麻烦，因此需要一种自动部署的技术。

#### 同步 Github 仓库
1. 在github上创建一个仓库，如 vitepress-blog
2. 将本地构建好的代码目录上传到 gitgub 中，
3. 在设置中开启 github pages，并设置部署分支为 gh-pages
4. 上传完成后就会自己执行部署

#### 忽略文件
同步文件到github远程仓库时，有些本地依赖环境数据不需要上传，可以在根目录增加一个 .gitignore 文件，配置内容如下
```.gitignore
node_modules
docs/.vitepress/cache
docs/.vitepress/dist
```


#### 配置文件​
配置文件 (.vitepress/config.js) 让你能够自定义 VitePress 站点的各个方面，最基本的选项是站点的标题和描述：
```js
export default {
  // 站点级选项
  title: 'VitePress',
  description: 'Just playing around.',

  themeConfig: {
    // 主题级选项
  }
}
```
- 可以通过 themeConfig 选项配置主题的行为。


#### 源文件​
.vitepress 目录之外的 Markdown 文件被视为源文件。

VitePress 使用 基于文件的路由：每个 .md 文件将在相同的路径被编译成为 .html 文件。例如，index.md 将会被编译成 index.html，可以在生成的 VitePress 站点的根路径 / 进行访问。


#### 静态页面构建
- VitePress 站点位于项目的 docs 目录中
- 默认的生成输出目录 （.vitepress/dist）
- VitePress 作为本地依赖项安装在项目中，并且你已在 package.json 中设置以下脚本：
```json
{
  "scripts": {
    "docs:build": "vitepress build docs",
    "docs:preview": "vitepress preview docs"
     // 可以通过传递 --port 作为参数来配置服务器的端口。
    // "docs:preview": "vitepress preview docs --port 8080"
  }
}
```

```bash
# 可以运行以下命令来构建文档：
npm run docs:build

# 构建文档后，通过运行以下命令可以在本地预览它：
npm run docs:preview
```
preview 命令将启动一个本地静态 Web 服务 http://localhost:4173，该服务以 .vitepress/dist 作为源文件。这是检查生产版本在本地环境中是否正常的一种简单方法。

<sub>更新于 2026-03-01</sub>

---

### 使用 Github Pages 自动部署 VitePress
> [部署 VitePress 站点 | VitePress](https://vitepress.dev/zh/guide/deploy#github-pages) 

核心流程：VitePress 通过 GitHub Actions 实现自动部署到 GitHub Pages，只需在仓库中配置 .github/workflows/deploy.yml 文件。核心步骤包括：在 vite.config.ts 设置 base 路径，配置 Actions 工作流进行构建（npm run build），最后利用 JamesIves/github-pages-deploy-action 将产物推送到 gh-pages 分支。

### VitePress 使用 Github Action 自动构建和部署 Github Pages
1. 初始化完成 vitepress 本地目录，并构建完成
2. 在项目的 .github/workflows 目录中创建一个名为 deploy.yml 的文件，其中包含这样的内容：


#### 参考官方文档
 [部署 VitePress 站点 | VitePress](https://vitepress.dev/zh/guide/deploy#github-pages) 
- 在存储库设置中的“Pages”菜单项下，选择“Build and deployment > Source > GitHub Actions”。
- 将更改推送到 main 分支并等待 GitHub Action 工作流完成。你应该看到站点部署到 https://<username>.github.io/[repository]/ 或 https://<custom-domain>/，这取决于你的设置。
- 默认式将本地产物推送到远程 master 分支，并使用 github action 完成 master 分支的 github pages 部署

##### 注意事项
- 确保 VitePress 中的 base 选项配置正确。有关更多详细信息，请参阅设置根路径。
- 根据配置，点将在每次推送到 main 分支时自动部署。


#### 自定义实现 vitepress 构建产物推送到远程
```yaml
# 构建 VitePress 站点并将其部署到 GitHub Pages 的示例工作流程
# action 的名称
name: Deploy GitHub Pages

# 触发条件：在 push 到 main 分支后
on:
  push:
    branches:
      - master
  # 允许你从 Actions 选项卡手动运行此工作流程
  workflow_dispatch:

# 任务
jobs:
  build-and-deploy:
    # 服务器环境：最新版 Ubuntu
    runs-on: ubuntu-latest
    steps:
      # 拉取代码
      - name: Checkout
        uses: actions/checkout@v2
        with:
          persist-credentials: false

      # 生成静态文件
      - name: Build
        run: npm install && npm run docs:build

      # 推送本地代码到远程仓库
      - name: Deploy 🚀
        uses: JamesIves/github-pages-deploy-action@v4
        with:
          # 这里的 ACCESS_TOKEN 名字需要和下文中的相对应
          ACCESS_TOKEN: ${{ secrets.ACCESS_TOKEN }}
          folder: docs/.vitepress/dist # ✨ 关键点：VitePress 的默认输出目录
          branch: gh-pages             # 部署到 gh-pages 分支
```
- github Ubuntu 默认带 node 环境，因此可以不进行 node 环境安装
- 这样处理完成后只是 gh-pages 分支代码推送完成，需要在 github pages 中设置 gh-pages 分支部署，否则不会自动部署

<sub>更新于 2026-03-01</sub>

---

### 使用 Github Action 初始化 VitePress 项目仓库
```yaml
name: VitePress Init

on:
  # 在针对 `main` 分支的推送上运行。如果你
  # 使用 `master` 分支作为默认分支，请将其更改为 `master`
  # push:
  #   branches: [main]

  # 允许你从 Actions 选项卡手动运行此工作流程
  workflow_dispatch:

env:
  TITLE: "VitePress"
  DESCRIPTION: "DESCRIPTION"
    

# 任务
jobs:
  build-and-deploy:
    # 服务器环境：最新版 Ubuntu
    runs-on: ubuntu-latest
    steps:
      # 拉取代码
      - name: Checkout
        uses: actions/checkout@v2
        with:
          persist-credentials: false

      # 使用 npm 本地初始化 vitepress  
      # npx vitepress init 旨在通过交互式问答帮助用户快速配置，目前没有官方直接跳过交互的参数（如 --yes）。
      # 若需自动化，建议直接手动创建 docs/.vitepress/config.js 文件，或使用 shell 脚本模拟输入。
      # 使用 echo 并管道传输预定义回答，跳过交互式提问(不推荐,官方随时可能更新问题顺序或内容，导致自动化失效。)
      - name: vitepress init
        run: |
          npm init
          npm add -D vitepress 
          # 交互式创建会失败
          echo -e "\n\n\n\n\n\n\n\n" | npx vitepress init

      # 覆盖创建: > .gitignore 会新建或覆盖现有的文件。
      # 追加内容: >> .gitignore 会在文件末尾追加内容。
      - name: Create .gitignore
        run: |
          echo "node_modules/" > .gitignore
          echo "*.log" >> .gitignore
          echo ".env" >> .gitignore
          echo "build/" >> .gitignore
          echo "docs/.vitepress/cache/" >> .gitignore
          echo "docs/.vitepress/dist/" >> .gitignore

      # 1. 递归创建目录结构
      # 2. 创建并写入 config.js 文件
      # 多行内容: 可以直接使用 cat 命令创建多行文件：
      - name: Create VitePress Config
        run: |
          mkdir -p docs/.vitepress
          cat <<EOF > docs/.vitepress/config.mts
          import { defineConfig } from 'vitepress'
          export default defineConfig({
            title: "title", 
            description: "description", 
            themeConfig: {
              nav: [
                { text: '首页', link: '/' }
              ]
            }
          })
          EOF

      #  # package.json 配置
      #  # 1. 确保 package.json 存在，如果不存在先创建一个基础版本
      # - name: Create package.json if not exists
      #   run: |
      #     if [ ! -f package.json ]; then
      #       echo '{"name": "docs""version": "1.0.0"}' > package.json
      #     fi

      # # 2. 手动追加/更新 VitePress 脚本
      # - name: Add VitePress scripts
      #   run: |
      #     # 检查 scripts 块是否存在，如果不存在则初始化它
      #     if ! grep -q "\"scripts\":" package.json; then
      #       sed -i 's/{/{ "scripts": {},/g' package.json
      #     fi
          
      #     # 在 scripts 中添加 docs:build 和 docs:dev
      #     # 使用 sed 在脚本块后插入
      #     sed -i 's/"scripts": {/"scripts": {\n    "docs:dev": "vitepress dev docs",\n  "docs:build": "vitepress build docs",\n "docs:preview": "vitepress preview docs", /g' package.json
      #     # 在最后一行前添加内容
      #     sed -i '$i \  "newKey": "newValue"' package.json

      # 2. 使用jq 更新 VitePress 脚本 key-val
      - name: Update package.json
        run: |
          # 示例：追加或修改 scripts 中的 build 命令
          # jq '.scripts["docs:build"] = "vitepress build ."' package.json > temp.json && mv temp.json package.json
          # 示例：添加一个新的自定义 key
          # jq '.customKey = "customValue"' package.json > temp.json && mv temp.json package.json

          jq '.scripts["docs:build"] = "vitepress build docs" | .scripts["docs:dev"] = "vitepress dev docs"' package.json > temp.json && mv temp.json package.json

      
      # 查看目录信息
      - name: check
        run: |
          ls -a
          ls docs/ -a
          cat package.json
          cat docs/.vitepress/config.mts
      
      # 本地构建静态页面
      - name: Build
        run: |
          npm install 
          npm run docs:build
      
      # 查看目录信息
      - name: check
        run: |
          ls -a
          ls docs/ -a
          ls docs/.vitepress/dist/ -a

      # 提交本地代码到远程仓库
      - name: Commit and Push
        run: |
          # 1. 配置身份
          git config --global user.name "shonee"
          git config --global user.email "shonee@gmail.com"
          
          # 2. 暂存更改（例如：构建生成的文档或初始化后的代码）
          git add .
    
          # 3. 检查是否有文件变动，避免空提交报错
          if git diff --quiet && git diff --staged --quiet; then
            echo "No changes to commit"
          else
            git commit -m "$(date '+%Y-%m-%d') github action auto push"
            # 使用 GITHUB_TOKEN 重新设置远程地址并推送
            # 这样可以免去账号密码输入
            # git remote set-url origin https://x-access-token:${{ secrets.GITHUB_TOKEN }}@://github.com{{ github.repository }}.git
            git remote set-url origin https://${{ github.actor }}:${{ github.token }}@github.com/${{ github.repository }}
            git push origin HEAD:master
          fi
```

<sub>更新于 2026-03-01</sub>

---

### 推送代码到 github远程分支

#### 提交代码到 github 指定分支，如 gh-pages （当前仓库）
```yaml
# 部署到 GitHub Pages
      - name: Deploy 🚀
        uses: JamesIves/github-pages-deploy-action@v4
        with:
          # 这里的 ACCESS_TOKEN 名字需要和下文中的相对应
          ACCESS_TOKEN: ${{ secrets.ACCESS_TOKEN }}
          folder: docs/.vitepress/dist # ✨ 关键点：VitePress 的默认输出目录
          branch: gh-pages             # 部署到 gh-pages 分支
```

#### 提交代码到 github 指定分支，如 gh-pages （其他仓库）
JamesIves/github-pages-deploy-action 的 v4 版本，原生支持跨仓库推送。
1. 在 GitHub 账号设置中生成一个 Personal Access Token (PAT)（勾选 repo 权限）。
2. 在当前源仓库（源码仓库）的 Settings -> Secrets and variables -> Actions 中，添加一个新的 Secret，命名为 MY_DEPLOY_TOKEN，值为刚才生成的 PAT。
```yaml
- name: Deploy to External Repository 🚀
  uses: JamesIves/github-pages-deploy-action@v4
  with:
    # 使用你刚才存入 Secrets 的 PAT
    token: ${{ secrets.MY_DEPLOY_TOKEN }}
    
    # 目标仓库的完整名称 (格式: 用户名/仓库名)
    repository-name: your-username/target-repo-name
    
    # 推送到的分支
    branch: gh-pages
    
    # 构建产物的实际目录 (VitePress 默认是这个)
    folder: docs/.vitepress/dist
    
    # 保持历史记录 (若设为 true 则每次是增量提交，否则是覆盖提交)
    clean: true 
```
- Target Repo 存在性：确保目标仓库已经创建。
- Base 路径：如果你的目标仓库是一个项目仓库（路径为 username.github.io/repo-name/），请务必在 docs/.vitepress/config.mts 中设置 base: '/repo-name/'，否则 CSS 和图片会 404。
- CNAME 文件：如果你使用了自定义域名，可以在 folder 指定的目录中放一个 CNAME 文件，或者在 Action 配置中添加 cname: yourdomain.com。
- 跨仓库推送时，Git 需要验证你对“另一个仓库”的写权限。默认的 GITHUB_TOKEN 权限范围仅限于当前运行 Action 的仓库，因此必须通过 PAT 或 Deploy Key 建立信任。
- MY_DEPLOY_TOKEN 一定要有 repo 权限（不需要 action 权限）


#### 提交本地代码到 master 分支 （当前仓库）
```yaml
# Runs a set of commands using the runners shell
      - name: Push to origin master
        # if: steps.git-status.outputs.changed == 'true'
        run: |
          echo start push
          ls
          # 1. 配置 Git 用户信息
          git config --global user.name "shonee"
          git config --global user.email "shonee@gmail.com"
          # 2. 暂存更改（例如：构建生成的文档或初始化后的代码）
          git add .
          
          # 检查是否有改动，防止空 commit 报错
          # git diff --quiet && git diff --staged --quiet || git commit -m "$(date '+%Y-%m-%d') github action auto push"
          # git push origin HEAD:master

          # 3. 检查是否有文件变动，避免空提交报错
          if git diff --quiet && git diff --staged --quiet; then
            echo "No changes to commit"
          else
            git commit -m "$(date '+%Y-%m-%d') github action auto push"
            git push
          fi
      - name: Push changes
        uses: ad-m/github-push-action@master
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
```
最新好像不好用了，http请求不行了，

<sub>更新于 2026-03-01</sub>
