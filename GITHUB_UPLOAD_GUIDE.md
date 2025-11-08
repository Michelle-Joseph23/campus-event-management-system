# GitHub Upload Guide

Step-by-step guide to upload your Campus Events Frontend project to GitHub.

---

## 📋 Prerequisites

1. **Git installed** ✅ (Already installed - version 2.47.0)
2. **GitHub account** (You mentioned you can provide this)
3. **Internet connection**

---

## 🚀 Step-by-Step Instructions

### Step 1: Initialize Git Repository

The project is not yet a git repository. Run these commands:

```bash
# Initialize git repository
git init

# Configure your git identity (if not already done)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### Step 2: Add Files to Git

```bash
# Add all files (respecting .gitignore)
git add .

# Check what will be committed
git status
```

### Step 3: Create Initial Commit

```bash
# Create your first commit
git commit -m "Initial commit: Campus Events Management Frontend

- React 18 frontend application
- Complete event management features
- Integration, regression, and mutation testing
- Build system with Vite
- Comprehensive documentation"
```

### Step 4: Create GitHub Repository

**Option A: Using GitHub Website (Recommended for beginners)**

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the **"+"** icon in the top right corner
3. Select **"New repository"**
4. Fill in the details:
   - **Repository name:** `campus-events-frontend` (or your preferred name)
   - **Description:** `Campus Events Management System - Frontend Application`
   - **Visibility:** Choose **Public** or **Private**
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click **"Create repository"**

**Option B: Using GitHub CLI (if installed)**

```bash
gh repo create campus-events-frontend --public --source=. --remote=origin --push
```

### Step 5: Connect Local Repository to GitHub

After creating the repository on GitHub, you'll see instructions. Use these commands:

```bash
# Add GitHub repository as remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/campus-events-frontend.git

# Verify remote was added
git remote -v
```

### Step 6: Push to GitHub

```bash
# Rename default branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

You'll be prompted for your GitHub credentials:
- **Username:** Your GitHub username
- **Password:** Use a **Personal Access Token** (not your GitHub password)

---

## 🔐 Creating a Personal Access Token (PAT)

If you haven't created a Personal Access Token:

1. Go to GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click **"Generate new token (classic)"**
3. Give it a name: `campus-events-upload`
4. Select scopes: Check **`repo`** (full control of private repositories)
5. Click **"Generate token"**
6. **Copy the token immediately** (you won't see it again)
7. Use this token as your password when pushing

---

## ✅ Verification

After pushing, verify your upload:

1. Go to your GitHub repository page
2. You should see all your files
3. Check that these are present:
   - ✅ `package.json`
   - ✅ `src/` folder
   - ✅ `vite.config.js`
   - ✅ `README_for_review1.md`
   - ✅ All documentation files

---

## 📝 Files That Will Be Uploaded

### ✅ Included Files:
- All source code (`src/`)
- Configuration files (`package.json`, `vite.config.js`, `stryker.conf.js`)
- Documentation files (`.md` files)
- `index.html`
- `.gitignore`

### ❌ Excluded Files (via .gitignore):
- `node_modules/` (dependencies - can be reinstalled)
- `dist/` (build output - can be regenerated)
- `.stryker-tmp/` (temporary test files)
- `coverage/` (test coverage reports)
- `*.log` files
- IDE settings
- OS-specific files

---

## 🔄 Future Updates

After the initial upload, to update your GitHub repository:

```bash
# Check status
git status

# Add changed files
git add .

# Commit changes
git commit -m "Description of changes"

# Push to GitHub
git push
```

---

## 🎯 Quick Command Summary

```bash
# 1. Initialize
git init

# 2. Add files
git add .

# 3. Commit
git commit -m "Initial commit: Campus Events Management Frontend"

# 4. Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/campus-events-frontend.git

# 5. Push
git branch -M main
git push -u origin main
```

---

## 🆘 Troubleshooting

### Issue: "fatal: not a git repository"
**Solution:** Make sure you're in the project directory and run `git init`

### Issue: "remote origin already exists"
**Solution:** 
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/campus-events-frontend.git
```

### Issue: Authentication failed
**Solution:** Use Personal Access Token instead of password

### Issue: "refusing to merge unrelated histories"
**Solution:**
```bash
git pull origin main --allow-unrelated-histories
git push -u origin main
```

---

## 📸 What to Screenshot

1. **Terminal showing git init**
2. **Terminal showing git add .**
3. **Terminal showing git commit**
4. **GitHub repository creation page**
5. **Terminal showing git push**
6. **GitHub repository page with all files**

---

## 🎉 Success Checklist

- [ ] Git repository initialized
- [ ] Files added and committed
- [ ] GitHub repository created
- [ ] Remote added
- [ ] Files pushed to GitHub
- [ ] All files visible on GitHub
- [ ] Repository is accessible

---

Once you provide your GitHub username, I can help you with the exact commands tailored to your account!

