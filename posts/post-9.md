---
title: "pyenv 管理多 python 版本"
slug: "post-9"
issueNumber: 9
summary: "参考文档：为Mac 设置Python多版本开发环境 参考文档：使用pyenv管理多版本python 使用 homebrew 安装 pyenv：brew install pyenv 参考文档：解决No module named ‘lzma’报错 为了能够让系统识别的 pyen..."
contentType: "post"
topics: ["mac","python"]
pinned: false
publishedAt: "2025-10-17T06:40:30Z"
updatedAt: "2026-12-10T02:27:51Z"
githubIssueUrl: "https://github.com/Shonee/issues-blog/issues/9"
---

### pyenv 管理多 python 版本
参考文档：[为Mac 设置Python多版本开发环境](https://gist.github.com/qct/b3675b18939dd028a976128a7e588179)

参考文档：[使用pyenv管理多版本python](https://juejin.cn/post/6844904036798332935#heading-10)

使用 homebrew 安装 pyenv：brew install pyenv

参考文档：[解决No module named ‘_lzma’报错](https://roundagent.com/2025/03/08/%E8%A7%A3%E5%86%B3no-module-named-_lzma%E6%8A%A5%E9%94%99/)

```bash
# 查看 pyenv 版本信息
pyenv --version

# 查看所有可安装的 python 版本
pyenv install --list

# 使用 pyenv 安装指定版本 python
pyenv install 3.7.13

# 安装新版本后rehash一下
pyenv rehash

# 使用 pyenv 卸载指定版本 python
pyenv uninstall 3.7.13

# 使用 pyenv 设置全局或局部（项目级）Python 版本。#实际上当你切换版本后, 相应的pip和包仓库都是会自动切换过去的
# 全局设置 Python 3.7.13
pyenv global 3.7.13

# 指定多个全局版本, 3版本优先
pyenv global 3.6.5 2.7.14

# pyenv 命令
# 查看当前 python 版本
pyenv version

# 查看所有 python 版本
pyenv versions

# 指定全局版本
pyenv global 3.6.5
```

为了能够让系统识别的 pyenv 安装的 python 信息，还需要配置环境变量，在 .zshrc 或 .bash_profile 文件中加入下述内容

```bash
# pyenv 的路径一般在 /Users/my_username/.pyenv/shims/python
export PYENV_ROOT="$HOME/.pyenv"
# $ echo 'PATH=$(pyenv root)/shims:$PATH' >> ~/.zshrc
export PATH="$SPYENV_ROOT/shims:$PATH'
eval "$(pyenv init --path)"
eval "$(pyenv init -)
```
+ 保存后记得 <font style="color:#000000;">source ~/.zshrc  更新</font>
+ <font style="color:#000000;">查看当前 python 版本信息：python --version  或者 python -V</font>
+ <font style="color:#000000;">查看当前 python 安装位置：which python</font>

python 官网：[https://www.python.org/](https://www.python.org/)

python 官方版本列表：[https://www.python.org/doc/versions/](https://www.python.org/doc/versions/)



pyenv项目地址:
[https://github.com/pyenv/pyenv](https://github.com/pyenv/pyenv?spm=ata.21736010.0.0.2c045484s2oLBA)

pyenv-vitualenv插件地址:
[https://github.com/pyenv/pyenv-virtualenv](https://github.com/pyenv/pyenv-virtualenv)
