# Custom New Tab Page

A beautiful, customizable new tab page for your browser with Google AI search integration and smart URL detection. Perfect for Microsoft Edge, Chrome, Firefox, and other Chromium-based browsers.

![Custom New Tab](https://img.shields.io/badge/Status-Active-success)
![License](https://img.shields.io/badge/License-MIT-blue)

## ✨ Features

- 🔍 **Google AI Search Integration** - Powered by Google's AI-enhanced search
- 🎨 **Beautiful UI** - Modern, glassmorphic design with customizable background
- 🌐 **Smart URL Detection** - Automatically detects URLs and navigates directly
- ⚙️ **Customizable** - Easy to configure search engine and appearance
- 🚀 **Lightweight** - Single HTML file, no dependencies
- 📱 **Responsive** - Works on all screen sizes

## 🚀 Quick Start

### Option 1: Local Installation

1. **Clone or download this repository**
   ```bash
   git clone https://github.com/yourusername/newtab.git
   cd newtab
   ```

2. **Customize your files** (optional):
   - Replace `assam1.jpg` with your own background image
   - Replace `icon.png` with your own favicon
   - Edit `config.js` to customize search engine settings

3. **Open `index.html` in your browser** to test

### Option 2: Browser Extension (Chrome/Edge)

1. **Download or clone this repository**

2. **Open your browser's extension management page:**
   - Chrome: `chrome://extensions/`
   - Edge: `edge://extensions/`

3. **Enable Developer Mode** (toggle in top-right)

4. **Click "Load unpacked"** and select the project folder

5. **Set as default new tab:**
   - Install a "Custom New Tab" extension from the browser store
   - Configure it to use your local `index.html` file

### Option 3: Direct Browser Settings (Edge)

1. **Open Microsoft Edge Settings**
   - Go to `edge://settings/newTabPage`

2. **Set custom new tab URL:**
   - Use a local file path or deployed URL
   - Format: `file:///D:/Code/newtab/index.html` (adjust path)

## 📦 Deployment

### GitHub Pages

**Important:** You must enable GitHub Pages in your repository settings before the workflow can deploy.

1. **Push your code to GitHub** (if not already done)
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/newtab.git
   git push -u origin main
   ```

2. **Enable GitHub Pages:**
   - Go to your repository on GitHub
   - Click **Settings** → **Pages** (in the left sidebar)
   - Under **Source**, select **"GitHub Actions"** (not "Deploy from a branch")
   - The workflow will automatically deploy on the next push

3. **Alternative: Deploy from branch** (simpler, no Actions needed):
   - Go to **Settings** → **Pages**
   - Under **Source**, select **"Deploy from a branch"**
   - Select branch: `main` (or `master`)
   - Select folder: `/ (root)`
   - Click **Save**

4. **Access your new tab page:**
   - URL: `https://yourusername.github.io/custom-new-tab-page/`
   - (Replace `yourusername` with your GitHub username)

### Netlify

1. **Drag and drop** the project folder to [Netlify Drop](https://app.netlify.com/drop)
2. **Or use Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod
   ```

### Vercel

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```

## ⚙️ Configuration

Edit `config.js` to customize your search engine:

```javascript
const CONFIG = {
    // Search engine URL (without query parameter)
    searchUrl: 'https://www.google.com/search',
    
    // Google AI search parameters (optional)
    searchParams: {
        sca_esv: '33d7c6e47e76292a',
        udm: '50',
        ntc: '1',
        aep: '1'
    },
    
    // Alternative search engines:
    // DuckDuckGo: 'https://duckduckgo.com/?q='
    // Bing: 'https://www.bing.com/search?q='
    // Brave: 'https://search.brave.com/search?q='
};
```

### Supported Search Engines

- **Google** (default with AI search)
- **DuckDuckGo** - Privacy-focused
- **Bing** - Microsoft's search engine
- **Brave Search** - Privacy-preserving
- **Any custom search engine** - Just update the URL format

## 🎨 Customization

### Background Image

Replace `assam1.jpg` with your own image. Recommended:
- Format: JPG, PNG, or WebP
- Size: 1920x1080 or higher for best quality
- File size: Keep under 2MB for faster loading

### Favicon

Replace `icon.png` with your own favicon:
- Size: 32x32 or 64x64 pixels
- Format: PNG or ICO

### Styling

Edit the `<style>` section in `index.html` to customize:
- Colors (search box, text, shadows)
- Fonts
- Search box size and position
- Background effects

## 📋 Browser Compatibility

- ✅ Microsoft Edge (Chromium)
- ✅ Google Chrome
- ✅ Brave Browser
- ✅ Opera
- ✅ Vivaldi
- ✅ Firefox (with extension)
- ✅ Safari (with extension)

## 🔧 Troubleshooting

### New tab page not loading

1. **Check file paths** - Ensure all files are in the same directory
2. **Check browser permissions** - Some browsers block local file access
3. **Use a local server** for testing:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js
   npx http-server
   ```

### Search not working

1. **Check `config.js`** - Ensure search URL is correct
2. **Check browser console** for JavaScript errors (F12)
3. **Verify internet connection**

### Background image not showing

1. **Check file name** - Must match exactly (case-sensitive)
2. **Check file path** - Use relative path `./assam1.jpg`
3. **Check file format** - Use JPG, PNG, or WebP

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Google for the search API
- All contributors and users of this project

## 📞 Support

If you encounter any issues or have questions:
- Open an issue on GitHub
- Check existing issues for solutions

---

**Made with ❤️ for a better browsing experience**

