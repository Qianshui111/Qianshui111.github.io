# Git 

![图片描述](../images/gitcommond.png)

### 1.1 初始化配置

```
# 初始化新仓库
git init 

# 查看全局配置
git config --global --list
# 查看当前目录配置
git config --list

# 配置用户信息
git config --global user.name "Your Name"
git config --global user.email "Your Email(XXX@example.com)"


# 局部配置
git config user.name "Name"
git config user.email "Emai"

# Http代理
git config --global http.proxy http://127.0.0.1:7890
git config --global https.proxy http://127.0.0.1:7890
```



### 1.2 首次绑定/推送

~~~
# 初始化
git init
# 加入暂存
git add .
# 提交
git commit -m "项目初始化"
# 本地主分支重命名
git branch -M main
# 关联远程仓库origin
git remote add origin https://github.com/Qianshui111/CPlusLearning.git
# 推送并绑定
git push -u origin main

##查看远程配置（不联网）
git remote -v

#查看本地分支+绑定的远程上游
git branch -vv

#查看工作区状态
git status
~~~



### 1.2 上传

~~~
# 添加单文件
git add .gitignore

# 添加相对文件夹中所有
git add ./Folder/Floder/

# 添加所有 (想要忽略写在.gitignore)
git add .

# 提交 
git commit -m ""

#查看工作区状态
git status 

# 推送到远程仓库
git push
~~~



### 1.3 常用

```git
# 克隆仓库
git clone <github-repository-url> 

# 同步远程所有信息
git fetch --all

# 切tag
git checkout tagxxx

# 基于tag创建新分支
git checkout -b tagxxx

# 推远程建立远程分支
git push --set-upstream origin tagxxx

# 清除单文件缓存
git rm --cached npm.bat

# 清除所有缓存
git rm -r --cached .

# pull --rebase：先把远程多出来的提交拉下来，再把你的本地提交接在后面
git pull --rebase origin main


# 查看所有分支
git branch

#切换到main分支
git checkout main

#创建并切换到main分支
git checkout -b -main

#查看日志  --oneline简单单行现实
git log
git log --oneline 


```

