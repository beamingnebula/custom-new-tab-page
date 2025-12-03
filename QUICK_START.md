# Quick Start Guide

Get your custom new tab page up and running in minutes!

## 🚀 Fastest Setup (5 minutes)

### Step 1: Download/Clone
```bash
git clone https://github.com/yourusername/newtab.git
cd newtab
```

### Step 2: Customize (Optional)
- Replace `assam1.jpg` with your background image
- Replace `icon.png` with your favicon
- Edit `config.js` to change search engine (if needed)

### Step 3: Test Locally
```bash
# Option A: Python
python -m http.server 8000

# Option B: Node.js
npx http-server -p 8000
```

Open `http://localhost:8000` in your browser.

### Step 4: Deploy (Choose one)

#### GitHub Pages (Free)
1. Push to GitHub
2. Go to **Settings** → **Pages**
3. Under **Source**, select **"Deploy from a branch"**
4. Select branch: `main` and folder: `/ (root)`
5. Click **Save**
6. Done! Your site is live at `https://yourusername.github.io/custom-new-tab-page/`

#### Netlify (Free)
1. Go to [netlify.com/drop](https://app.netlify.com/drop)
2. Drag and drop the project folder
3. Done! Your site is live instantly

#### Vercel (Free)
```bash
npm install -g vercel
vercel
```

## 🔧 Browser Setup

### Microsoft Edge
1. Install "Custom New Tab" extension from Edge Add-ons
2. Configure to use your deployed URL or local file path

### Chrome
1. Install "Custom New Tab" extension from Chrome Web Store
2. Configure to use your deployed URL

### As Browser Extension
1. Open `chrome://extensions/` or `edge://extensions/`
2. Enable "Developer mode"
3. Click "Load unpacked"
4. Select this project folder

## ⚙️ Configuration Examples

### Switch to DuckDuckGo
Edit `config.js`:
```javascript
search: {
    url: 'https://duckduckgo.com/',
    queryParam: 'q',
    params: {}
}
```

### Switch to Bing
Edit `config.js`:
```javascript
search: {
    url: 'https://www.bing.com/search',
    queryParam: 'q',
    params: {}
}
```

## ❓ Need Help?

- Check [README.md](README.md) for detailed documentation
- Open an issue on GitHub
- Check existing issues for solutions

---

**That's it! Enjoy your custom new tab page! 🎉**

