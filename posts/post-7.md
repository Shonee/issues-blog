---
title: "Homebrew 安装使用教程（必备！）"
slug: "post-7"
issueNumber: 7
summary: "Homebrew is the easiest and most flexible way to install the UNIX tools Apple didn’t include with OS X. 官方的解释非常明了，Homebrew是一个包管理器，用于在Mac上..."
contentType: "post"
topics: ["mac"]
pinned: false
publishedAt: "2025-10-17T06:31:58Z"
updatedAt: "2026-12-10T02:27:49Z"
githubIssueUrl: "https://github.com/Shonee/issues-blog/issues/7"
---

### Homebrew 介绍
> Homebrew is the easiest and most flexible way to install the UNIX tools Apple didn’t include with OS X. 官方的解释非常明了，Homebrew是一个包管理器，用于在Mac上安装一些OS X没有的UNIX工具（比如著名的wget）。
>
> Homebrew将这些工具统统安装到了 /usr/local/Cellar 目录中，并在 /usr/local/bin 中创建符号链接。
>

> 官方网站：[https://brew.sh/zh-cn/](https://brew.sh/zh-cn/)
>


### Homebrew 安装流程
1. 进入 homebrew 官方网站
2. 复制官方提供的安装命令，如下

```bash
# 官网命令
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# 使用镜像（国内网络）
/bin/bash -c "$(curl -fsSL https://gitee.com/cunkai/HomebrewCN/raw/master/Homebrew.sh)"
```

3. 本地打开终端，粘贴命令后确认开始下载安装 homebrew
4. 也可以从开源仓库地址下载后手动安装：[https://github.com/Homebrew/brew/releases](https://github.com/Homebrew/brew/releases)
5. homebrew 需要 Xcode 支持，安装过程中会下载 Xcode，等待安装即可，如果卡住建议开启 vpn 或使用镜像地址
6. 安装完成后需要重启终端，然后使用命令 brew -v ，输出版本信息说明安装完成

### 默认安装目录
需要注意的是Homebrew会把所有软件下载到默认目录中，一般是/usr/local/Cellar中，需要更改的话在安装Homebrew时需要指定安装目录，之后下载的软件会放到Homebrew的目录中。


### Homebrew 换源
```bash
# 阿里云源
echo 'export HOMEBREW_BOTTLE_DOMAIN=https://mirrors.aliyun.com/homebrew/homebrew-bottles' >> ~/.zprofile
echo 'export HOMEBREW_API_DOMAIN=https://mirrors.aliyun.com/homebrew/homebrew-bottles/api' >> ~/.zprofile
source .zprofile

# 清华源
echo 'export HOMEBREW_API_DOMAIN="https://mirrors.tuna.tsinghua.edu.cn/homebrew-bottles/api"' >> ~/.zprofile
echo 'export HOMEBREW_BOTTLE_DOMAIN="https://mirrors.tuna.tsinghua.edu.cn/homebrew-bottles"' >> ~/.zprofile
source .zprofile
```

自 brew 4.0 起HOMEBREW_INSTALL_FROM_API 会成为默认行为，之前的换源方法可能无效。

参考：[https://mirrors.tuna.tsinghua.edu.cn/help/homebrew/](https://mirrors.tuna.tsinghua.edu.cn/help/homebrew/)


### Homebrew 常用命令
+ brew list  //列出已安装软件
+ brew install git;//安装git
+ brew uninstall git;//卸载git
+ brew search git;//查找git版本信息
+ brew upgrade git;//升级本地git版本
+ brew info git;//列出已安装git的信息
+ brew cleanup git 清理 git 安装信息
+ brew cleanup 清理所有安装信息
+ brew cask install java8;//安装有图形界面的软件
+ brew cask uninstall java8;//卸载有图形界面的软件

       

### Homewbrew 卸载方法
```bash
# 一键卸载脚本
/bin/zsh -c "$(curl -fsSL https://gitee.com/cunkai/HomebrewCN/raw/master/HomebrewUninstall.sh)"

# 卸载Homebrew
/usr/bin/ruby -e "\$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/master/uninstall)"

# 卸载方法2
cd `brew --prefix`
rm -rf Cellar
brew prune 
rm `git ls-files` 
rm -rf Library .git .gitignore bin/brew
rm  -rf README.md share/man/man1/brew
rm -rf Library/Homebrew Library/Aliases 
rm -rf Library/Formula Library/Contributions
rm -rf ~/Library/Caches/Homebrew
```


### homebrew 安装 node
brew install node
node -v

#### homebrew 安装 Groovy
brew install groovy
groovy -v
