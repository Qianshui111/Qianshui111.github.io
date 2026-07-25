# Git 

### 1.1 初始化配置

```
# 初始化新仓库
git init 

# 配置用户信息
git config --global user.name "Your Name"
git config --global user.email "Your Email(XXX@example.com)"

```

### 1.2 常用

```git
# 克隆仓库
git clone <github-repository-url> 

# 添加单文件
git add .gitignore

# 添加所有 (想要忽略写在.gitignore)
git add . 

# 提交 
git commit -m ""

# 清除单文件缓存
git rm --cached npm.bat

# 清除所有缓存
git rm -r --cached .

# pull --rebase：先把远程多出来的提交拉下来，再把你的本地提交接在后面
git pull --rebase origin main

# 推送到远程仓库
git push


```

