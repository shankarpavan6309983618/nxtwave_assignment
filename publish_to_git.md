# How to publish this project to GitHub

1. Create a new repository on GitHub (e.g., `nxtwave-assignment`). Do NOT initialize with README.
2. On your machine, from inside the `nxtwave_assignment` folder:
```bash
git init
git add .
git commit -m "Initial commit - NxtWave assignment assets"
# Replace the URL with your repo's remote URL
git remote add origin https://github.com/<your-username>/nxtwave-assignment.git
git branch -M main
git push -u origin main
```
3. Optional: Add a GitHub Actions workflow or README improvements.
4. To share publicly, enable the repo visibility to Public in GitHub settings.