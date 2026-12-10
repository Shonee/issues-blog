---
title: "Python 文件操作"
slug: "post-5"
issueNumber: 5
summary: "1. os.listdir() 2. os.walk() 3. pathlib.Path.glob()"
contentType: "guide"
topics: ["python"]
pinned: false
publishedAt: "2025-10-06T15:45:52Z"
updatedAt: "2026-12-09T09:23:24Z"
seriesPath: ["python-handbook"]
parentIssueNumber: 21
githubIssueUrl: "https://github.com/Shonee/issues-blog/issues/5"
---

### Python 查看指定目录下文件信息
1. os.listdir()
2. os.walk()
3. pathlib.Path.glob()

```python
# os.listdir(path) 会返回指定路径 path 下包含的所有文件和子目录名称的列表。 不遍历子目录
def get_files_in_directory(directory_path):
    """
    获取指定目录下所有文件和子目录的名称
    """
    try:
        file_list = os.listdir(directory_path)
        print(f"'{directory_path}' 目录下的内容：")
        for item in file_list:
            print(item)
        return file_list
    except FileNotFoundError:
        print(f"错误：目录 '{directory_path}' 不存在")
        return []
# print(get_files_in_directory('/ql/data/scripts/'))

# 使用 os.walk() (适用于遍历所有子目录的文件)
def get_all_files_recursively(directory_path):
    """
    递归遍历指定目录及其所有子目录，获取所有文件的完整路径
    """
    all_files = []
    for dirpath, dirnames, filenames in os.walk(directory_path):
        for filename in filenames:
            full_path = os.path.join(dirpath, filename) # 拼接成完整路径
            all_files.append(full_path)
            # print(f"文件：{full_path}")
    return all_files
all_files_recursively = get_all_files_recursively('/ql/data/scripts/')
all_files_recursively = list(filter(lambda f: f.endswith('.py'), all_files_recursively))
# print(all_files_recursively)


# 使用 pathlib.Path.glob() (推荐用于按模式匹配)
# pathlib 模块提供了面向对象的文件系统路径操作方法。 
# Path(directory_path).glob('*.txt') 可以直接返回指定目录下的所有 .txt 文件对象。 

def get_files_by_pattern(directory_path, pattern):
    """
    使用 glob 模式获取指定目录下的文件列表，不支持递归遍历
    """
    from pathlib import Path

    path_obj = Path(directory_path)
    # glob() 方法返回一个生成器，需要转换为列表才能看到结果
    file_list = list(path_obj.glob(pattern))
    print(f"'{directory_path}' 目录下匹配 '{pattern}' 的文件：")
    for file_path in file_list:
        print(file_path)
    return file_list
pattern = "*.py"
# print(get_files_by_pattern('/ql/data/scripts/', pattern))
```
