# GitHub Setup Guide

Follow these steps to push this project to GitHub:

## 1. Create a New Repository on GitHub

1. Go to [GitHub](https://github.com) and sign in
2. Click the "+" icon in the top right corner
3. Select "New repository"
4. Choose a repository name (e.g., `react-native-navigation-app`)
5. **Do NOT** initialize with README, .gitignore, or license (we already have these)
6. Click "Create repository"

## 2. Initialize Git and Push to GitHub

Open your terminal in the project directory and run:

```bash
# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: React Native app with Bottom Tab and Drawer Navigation"

# Add remote repository (replace with your GitHub username and repo name)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## 3. Update README (Optional)

After pushing, you may want to:
- Update the repository URL in README.md
- Add your GitHub username in the Author section
- Add screenshots of your app

## 4. Verify

Visit your repository on GitHub to verify all files were pushed correctly.

