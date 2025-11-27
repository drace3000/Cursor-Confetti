# Confetti Explosion - Mobile App

A fun Progressive Web App (PWA) that creates colorful confetti explosions with an animated inchworm!

## 🚀 How to Install on Your Phone

### Option 1: Host it Online (Recommended)
1. Upload all files to a web server (GitHub Pages, Netlify, Vercel, or any hosting service)
2. Visit the URL on your phone's browser
3. Look for an "Add to Home Screen" or "Install" prompt
4. Tap it to install the app

### Option 2: Use a Local Server
1. **On your computer**, start a local web server:
   ```bash
   # Using Python 3
   python3 -m http.server 8000
   
   # Or using Node.js
   npx http-server -p 8000
   ```

2. **Find your computer's IP address:**
   ```bash
   # Linux/Mac
   ip addr show | grep "inet " | grep -v 127.0.0.1
   
   # Or check your network settings
   ```

3. **On your phone**, open a browser and go to:
   ```
   http://YOUR_COMPUTER_IP:8000
   ```
   (Replace `YOUR_COMPUTER_IP` with your actual IP address)

4. **Install the app:**
   - **Android/Chrome**: Tap the menu (3 dots) → "Add to Home screen" or "Install app"
   - **iPhone/Safari**: Tap the Share button → "Add to Home Screen"

### Option 3: Use ngrok (for easy local testing)
1. Install ngrok: https://ngrok.com/
2. Start your local server (as above)
3. Run: `ngrok http 8000`
4. Use the ngrok URL on your phone to access the app

## 📱 Features

- 🎉 Multiple confetti types (Normal, Animals, Dinosaurs)
- 🐛 Animated inchworm that crawls around
- 📱 Fully responsive and touch-friendly
- 🔄 Works offline (after first load)
- 🎨 Beautiful gradient design

## 📂 Files

- `index.html` - Main HTML file
- `style.css` - Styles and mobile optimizations
- `script.js` - App logic and animations
- `manifest.json` - PWA manifest for app installation
- `service-worker.js` - Service worker for offline support
- `icon-192.png` & `icon-512.png` - App icons

## 🛠️ Development

To run locally:
```bash
python3 -m http.server 8000
# Then visit http://localhost:8000
```

## 📝 Notes

- The app works best when served over HTTPS (or localhost)
- Some browsers require HTTPS for service workers to work
- For local testing, `localhost` or `127.0.0.1` works fine


