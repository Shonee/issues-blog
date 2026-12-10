---
title: "Python 直接操作 Github API"
slug: "post-4"
issueNumber: 4
summary: "python 通过 github api 上传图片，实现免费的图床 | 小牛呼噜噜 使用GitHub的API实现文件上传--李渣渣（lizaza.cn）文件的上传、下载通过github token api-CSDN博客 用Python操作github api创建仓库，上传i..."
contentType: "guide"
topics: ["github","python"]
pinned: false
publishedAt: "2025-10-06T15:37:38Z"
updatedAt: "2026-12-09T09:23:21Z"
seriesPath: ["post-13","post-1"]
parentIssueNumber: 1
githubIssueUrl: "https://github.com/Shonee/issues-blog/issues/4"
---

### 新增任意类型文件（文件上传）
```python
# 上传文件到 github
# 将文件转换为base64编码，github 上传文件必须将文件以base64格式上传
def get_file_base64_content(file_path):
    import base64
    with open(file_path, 'rb+') as f:
        data_b64 = base64.b64encode(f.read()).decode('utf-8')
        print(f'data_b64:{data_b64}')
        return data_b64

# 上传文件
def upload_file(file_path, file_name):
    import json
    import requests

    token = "token"
    url = "https://api.github.com/repos/Shonee/ql_data_backup/contents/zip/"+file_name  # 用户名、库名、路径
    headers = {"Authorization": "token " + token}
    print(f'file_path:{file_path}')
    content = get_file_base64_content(file_path)
    data = {
        "message": "message",
        "committer": {
            "name": "Shonee",
            "email": "1048394082@qq.com"
        },
        "content": content
    }
    data = json.dumps(data)
    req = requests.put(url=url, data=data, headers=headers)
    req.encoding = "utf-8"
    re_data = json.loads(req.text)
    print("re_data:", re_data)
    print(re_data['content']['sha'])
    print("https://cdn.jsdelivr.net/gh/Shonee/ql_data_backup/zip/"+file_name)

upload_file(outDir+outFileName, outFileName)
```


### 参考文档
 [python 通过 github api 上传图片，实现免费的图床 | 小牛呼噜噜](https://xiaoniuhululu.com/2021-10-20_python-github-api-upload-picture) 
 [使用GitHub的API实现文件上传--李渣渣（lizaza.cn）_文件的上传、下载通过github token api-CSDN博客](https://blog.csdn.net/qq_30238975/article/details/106148815) 
 [用Python操作github api创建仓库，上传index.html文件，并创建github page页面_python github api-CSDN博客](https://blog.csdn.net/weixin_44786530/article/details/130059244)
