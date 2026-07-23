# 开放教材馆：中小学开放电子教科书示例

一个基于 [TeachBooks](https://github.com/TeachBooks/template) 的中文开放电子教科书书架。目前已创建数学、语文、英语三个学科共 16 本书的入口和目录骨架，其中包括《SAT 数学》；《初中数学》包含“有理数”互动示例。

在线阅读：[https://knightren.github.io/open-textbook-library/main/](https://knightren.github.io/open-textbook-library/main/)

## 内容原则

本项目参考中国初中数学的通行课程结构，但所有讲解、例题、练习和页面设计均为重新创作。它不是人民教育出版社教材的复制版或官方电子版，不包含教材扫描页、原文、原插图或版式复刻。

## 本地运行

需要 Python 3.10 或更高版本。macOS 示例：

```bash
python3.12 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
teachbooks build book
python3 -m http.server 8000 -d book/_build/html
```

浏览器打开 `http://localhost:8000`。

## 开放许可

本示例沿用模板的 [CC BY 4.0](LICENSE) 许可。使用或改编时请保留来源与许可说明。
