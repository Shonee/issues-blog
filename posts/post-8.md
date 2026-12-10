---
title: "JDK 安装使用和多版本管理"
slug: "post-8"
issueNumber: 8
summary: "官网：https://www.oracle.com/java/technologies/downloads/ 官网下载需要登录，可以到网站找共享账号：https://bugmenot.com/view/oracle.com 国内镜像地址 + https://www.injd..."
contentType: "post"
topics: ["java","mac"]
pinned: false
publishedAt: "2025-10-17T06:37:08Z"
updatedAt: "2026-12-09T09:23:41Z"
githubIssueUrl: "https://github.com/Shonee/issues-blog/issues/8"
---

### JDK 基本信息
> 官网：[https://www.oracle.com/java/technologies/downloads/](https://www.oracle.com/java/technologies/downloads/)
>
> 官网下载需要登录，可以到网站找共享账号：[https://bugmenot.com/view/oracle.com](https://bugmenot.com/view/oracle.com)
>
> 国内镜像地址
>
> + [https://www.injdk.cn/](https://www.injdk.cn/)
> + [https://www.azul.com/downloads/?package=jdk#zulu](https://www.azul.com/downloads/?package=jdk#zulu)
>
> 如果是M系列芯片的选择 Arm64 DMG installer 对应的链接点击即可自动跳转下载
>
> 如果是intel系列的选择 X64 DMG installer 对应的链接点击即可自动跳转下载
>

java8：[https://www.oracle.com/java/technologies/downloads/#java8-mac](https://www.oracle.com/java/technologies/downloads/#java8-mac)

java17：[https://www.oracle.com/java/technologies/downloads/#java17-mac](https://www.oracle.com/java/technologies/downloads/#java17-mac)


### JDK 安装流程
1. 下载需要的 jdk 版本，双击安装 dmg 文件
2. mac java 安装路径：<font style="color:#000000;">ls /Library/Java/JavaVirtualMachines，多个版本的文件均会默认安装在该路径</font>
3. 安装完成后可以使用 java -version 查看当前 java 版本信息
4. 使用 `/usr/libexec/java_home -V`查看当前 jdk  安装路径

### 多版本 jdk 环境管理
参考文档：[修改系统环境变量，以自如的切换多个版本的 jdk](https://gist.github.com/hellokaton/62d8a39b1f531f49e5025f31834a73dc)

<font style="color:#000000;">如果需要管理多个版本的 jdk，则需要通过命令修改环境变量的方法。</font>

1. 根据终端类型编辑对应的配置文件，如 bash：vim ~/.bash_profile. 或 vim ~/.zshrc
2. 在配置文件中加入如下 jdk 环境变量信息

```bash
JAVA_HOME_8=/Library/Java/JavaVirtualMachines/jdk1.8.0_192.jdk/Contents/Home
JAVA_HOME_11=/Users/Kevin/development/tools/jdk-11.0.16.1.jdk/Contents/Home
JAVA_HOME_17=/Users/Kevin/development/tools/jdk-17.0.4.1.jdk/Contents/Home
JAVA_HOME_21=/Users/Kevin/development/tools/jdk-21.jdk/Contents/Home

JRE_HOME=$JAVA_HOME/jre
PATH=$PATH:$JAVA_HOME/bin
CLASSPATH=$JAVA_HOME/lib/tools.jar:$JAVA_HOME/lib/dt.jar:.

# 默认JDK版本
export JAVA_HOME=$JAVA_HOME_8
export JRE_HOME
export PATH
export CLASSPATH
 
alias jdk8="export JAVA_HOME=$JAVA_HOME_8"
alias jdk11="export JAVA_HOME=$JAVA_HOME_11"
alias jdk17="export JAVA_HOME=$JAVA_HOME_17"
alias jdk21="export JAVA_HOME=$JAVA_HOME_21"
```

+ 编辑完成后，保存退出，注意不要影响其他环境变量配置
+ 刷新配置文件，使环境变量生效：`source ~/.bash_profile`
+ 查看当前使用的 JDK 版本：`java -version`
+ 使用命令切换 JDK 版本：`jdk17`

### IDEA 编译器中切换 jdk 版本
Preferences | Build, Execution, Deployment | Build Tools | Maven | Runner | JRE，切换正确JDK版本即可。
