---
title: "Python zipfile 实现文件压缩解压"
slug: "post-3"
issueNumber: 3
summary: "使用的是python的zipfile库，在Python 中使用 zipfile.ZipFile 对象的 write() 方法将文件添加到ZIP 归档中，需要先以写入模式 (\"w\"、\"a\" 或 \"x\") 打开 ZipFile 对象，然后调用 zipfile.write(fil..."
contentType: "guide"
topics: ["python"]
pinned: false
publishedAt: "2025-10-06T05:35:40Z"
updatedAt: "2026-12-10T02:27:44Z"
seriesPath: ["python-handbook"]
parentIssueNumber: 21
githubIssueUrl: "https://github.com/Shonee/issues-blog/issues/3"
---

### zipfile 介绍
使用的是python的zipfile库，在Python 中使用 zipfile.ZipFile 对象的 write() 方法将文件添加到ZIP 归档中，需要先以写入模式 ("w"、"a" 或 "x") 打开 ZipFile 对象，然后调用 zip_file.write(filename) 将文件添加到压缩包内，最后使用 with 语句或 close() 方法确保文件被正确关闭。 


### 操作流程
1. 导入模块： 导入 zipfile 模块。
2. 创建 ZipFile 对象： 使用 zipfile.ZipFile() 函数，指定ZIP 文件名和打开模式（"w" 写入新ZIP 文件，"a" 追加到现有ZIP 文件，"x" 创建新ZIP 文件，如果文件已存在则失败）。
3. 使用 write() 方法： 调用 ZipFile 对象的 write(filename) 方法，其中 filename 是要添加到ZIP 文件的文件路径。
4. 关闭文件： 使用 with 语句自动管理文件关闭，或在操作完成后手动调用 close() 方法。

#### 关键参数和注意事项 
- 模式： "w" 模式会创建新的ZIP 文件，如果文件已存在则会清空并重写。 "a" 模式会在现有ZIP 文件基础上追加内容。 "x" 模式表示独占创建，如果文件已存在则会引发 FileExistsError。
- write() 方法的 arcname 参数： zipf.write(filename, arcname) 允许你为添加到ZIP 文件内的文件指定不同的名称和路径。 如果不指定 arcname，它会使用文件的原始名称。
- 上下文管理器： with 语句是推荐的使用方式，它可以确保在代码块执行完毕后（无论是否发生错误），ZIP 文件会被自动关闭，避免数据丢失或文件损坏。


### Demo：压缩和解压操作
```python
def unzipFile(zipFilePath:str, outDir:str):
    """
    解压zip文件
    :param zipFilePath: zip文件路径
    :param outDir: 解压路径
    :return: 无
    """
    import os
    import zipfile

    try:
        print(f'开始解压...')
        print(f'输入文件：{zipFilePath}, 文件列表：{os.listdir(zipFilePath)}')
        print(f'输出目录：{outDir}, 文件列表：{os.listdir(outDir)}')

        zFile = zipfile.ZipFile(zipFilePath)
        zFile.extractall(path=outDir)
        zFile.close()
        print("解压完成, 输出目录文件列表：", os.listdir(outDir))
    except Exception as e:
        print(f"读取 ZIP 文件时发生错误：{e}")

def zipDir(needZipDirPath:str, outDir:str, outFileName:str):
    """
    压缩指定文件夹, zipfile 打包文件夹，压缩文件夹为zip包
    :param dirpath: 目标文件夹路径
    :param outFullName: 压缩文件保存路径+xxxx.zip
    :return: 无
    """
    import os
    import zipfile

    try:
        if not os.path.exists(outDir):
            os.makedirs(outDir)
        
        print(f'开始压缩...')
        print(f'压缩目录：{needZipDirPath}, 文件列表：{os.listdir(needZipDirPath)}')
        print(f'输出目录：{outDir}, 文件列表：{os.listdir(outDir)}')
    
        zip = zipfile.ZipFile(outDir+outFileName, "w", zipfile.ZIP_DEFLATED)
        for path, dirnames, filenames in os.walk(needZipDirPath):
            fpath = path.replace(needZipDirPath, '')
            # print(fpath)
    
            for filename in filenames:
                # print(filename)
                # print(os.path.join(path, filename))
                # print(os.path.join(fpath, filename))
                
                # 压缩会保留根目录，解压后需要从根目录开始
                # zip.write(os.path.join(path, filename))
                
                # 去掉目标根路径，只对目标文件夹下边的文件及文件夹进行压缩
                zip.write(os.path.join(path, filename), os.path.join(fpath, filename))
                
        zip.close()
        print("压缩完成, 输出目录文件列表：", os.listdir(outDir))
    except Exception as e:
        print(f"写入 ZIP 文件时发生错误：{e}")

if __name__ == '__main__':
    from datetime import datetime
    date = datetime.now().strftime('%Y-%m-%d')

    outDir = '/ql/data/backups/'
    outDir = '/Users/a416727/VsCodeProjects/data/backups/'
    outFileName = f'qinglong_backup_zip_{date}.zip'
    needZipDirPath = '/ql/data/scripts/'
    needZipDirPath = '/Users/a416727/VsCodeProjects/github/Python/PythonScript/script'

    zipDir(needZipDirPath, outDir, outFileName)
```


### 参考文档
 [(99+ 封私信 / 1 条消息) Python Zipfile模块详细教程 - 知乎](https://zhuanlan.zhihu.com/p/672994968) 
 [zipfile --- 操作 ZIP 归档文件](https://docs.python.org/zh-cn/3.13/library/zipfile.html)
