---
title: "Mac 环境变量管理配置"
slug: "post-12"
issueNumber: 12
summary: "参考文档：Mac系统 .zprofile、.zshrc 和 .bashprofile 区别及作用 更改 shell 终端： 在 Mac 上将 zsh 用作默认 Shell - 官方 Apple 支持 (中国) 如果当前使用的shell是zsh就编辑 .zshrc 文件，如果..."
contentType: "post"
topics: ["mac"]
pinned: false
publishedAt: "2025-10-27T04:48:27Z"
updatedAt: "2026-12-10T02:27:55Z"
githubIssueUrl: "https://github.com/Shonee/issues-blog/issues/12"
---

### Mac 查看终端环境变量配置文件
参考文档：[Mac系统 .zprofile、.zshrc 和 .bash_profile 区别及作用 ](https://www.cnblogs.com/youhui/p/18402905) 

更改 shell 终端： [在 Mac 上将 zsh 用作默认 Shell - 官方 Apple 支持 (中国)](https://support.apple.com/zh-cn/102360)

如果当前使用的shell是zsh就编辑 .zshrc 文件，如果是bash就编辑 .bash_profile 文件。
使用 echo $0 或  `echo $SHELL` 命令查看你所使用的 shell
- 如果是 bash 配置文件则为 ~/.bash_profile
- 如果是 zsh，则配置文件为 ~/.zshrc

更新配置文件 source ~/.zshrc，配置同步更新 .bash_profile 文件
```bash
touch ~/.zshrc
 
add:
source ~/.bash_profile
 
source ~/.zshrc
```

### Mac 查看环境变量命令
```bash
# 这个命令会一次性列出所有环境变量的键值对，输出格式为：VAR1=value1；VAR2=value2；...
printenv

# 查看指定变量名，只查看指定的环境变量的值；或者使用 echo $VAR 命令查看指定环境变量的值
printenv VAR
echo $VAR

# 查看环境变量配置路径
echo $PATH
```

### Mac 查看环境变量在哪个文件配置
Mac系统的环境变量，加载顺序为：

/etc/profile  /etc/paths ~/.bash_profile ~/.bash_login ~/.profile ~/.bashrc

然/etc/profile和/etc/paths是系统级别的，系统启动就会加载，后面几个是当前用户级的环境变量。后面3个按照从前往后的顺序读取，如果~/.bash_profile文件存在，则后面的几个文件就会被忽略不读了，如果~/.bash_profile文件不存在，才会以此类推读取后面的文件。~/.bashrc没有上述规则，它是bash shell打开的时候载入的。



mac 一般使用bash作为默认shell，通常情况下环境变量是在 Shell 配置文件中设置的，Mac上默认的 Shell 是 bash。

+ 如果是系统级别的全局环境变量，则在文件 **/etc/bashrc** 中进行设置。
+ 如果是用户级别的自定义环境变量，则在文件 **~/.bash_profile** 中进行设置。



打开终端,输入命令"open ~/.bash_profile",即可打开环境变量文件;

+ **open -e ~/.bash_profile**，可以直接打开环境变量文件
+ 在open的文件中,可以查看、设置和修改电脑上的环境变量;
+ 修改完毕后,点击文件上方的"保存"按钮,即可保存修改的环境变量。

### Mac 怎么配置环境变量（新增）
1. 直接在终端中使用 export 命令添加环境变量

```bash
# 修改文件 /etc/bashrc，添加环境变量定义。
export JAVA_HOME=/usr/libexec/java_home

# 修改文件 ~/.bash_profile，添加环境变量定义。
export ANDROID_HOME=~/Library/Android/sdk
```

2. 在 .bash_profile 中添加环境变量的定义，并在终端中运行 **source ~/.bash_profile** 命令使其生效

```bash
# 在 .bash_profile 中添加环境变量的定义
sudo vim ~/.bash_profile
# 增加如下配置内容
export ANT_HOME=/usr/local/ant

# 添加完毕之后，记得执行下面这个命令，使之立即生效：
source ~/.bash_profile
```

#### Mac怎么更改环境变量
更改环境变量的值和添加环境变量的定义类似，只需要重新赋值即可。

```bash
export JAVA_HOME=/Library/Java/JavaVirtualMachines/jdk1.8.0_181.jdk/Contents/Home
```

#### Mac 使用 zsh 终端配置环境变量
在mac里默认使用的是zsh终端，环境变量写到.bash_profile文件后，通过source ~/.bashrc 也确实生效了，但是一旦关闭这个终端后，要想再次使用配置好的环境变量，需要再次使用source命令，在大佬的帮助下，发现是使用的终端为zsh的原因，如果使用的是bash则不会出现这个问题。


解决方法：

1. 直接在 ~/.zshrc 中配置环境变量

```bash
export path
```

2. 在 zshrc 里面链接 bash_profile 文件

```bash
source .bash_profile
```
