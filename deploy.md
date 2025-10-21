# Phone Menu Simulator - Deployment Guide

## 🚀 Deploy to Vercel

Your phone menu simulator is ready to deploy! Here are the steps:

### Option 1: Deploy via Vercel Website (Recommended)

1. **Go to [vercel.com](https://vercel.com)**
2. **Sign in** with your GitHub account
3. **Click "New Project"**
4. **Import your repository** (you'll need to push this to GitHub first)
5. **Configure the project:**
   - Framework Preset: Next.js
   - Root Directory: `./` (default)
   - Build Command: `npm run build`
   - Output Directory: `.next` (default)
6. **Click "Deploy"**

### Option 2: Deploy via GitHub

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Phone Menu Simulator"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/phone-menu.git
   git push -u origin main
   ```

2. **Connect to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import from GitHub
   - Select your `phone-menu` repository
   - Deploy!

### Option 3: Manual Vercel CLI (if working)

```bash
npx vercel@latest
```

## 📁 Important: Audio Files

**Before deploying, make sure to upload your audio files to the correct directories:**

```
public/audio/v2/
├── main/
│   └── HAEA-Welcome-Intro.mp3
├── general/
│   ├── HAEA-Welcome-General.mp3
│   ├── HAEA-General-1.mp3
│   ├── HAEA-General-2.mp3
│   ├── HAEA-General-3.mp3
│   ├── HAEA-General-4.mp3
│   ├── HAEA-General-5.mp3
│   ├── HAEA-General-6.mp3
│   ├── HAEA-General-7.mp3
│   ├── HAEA-General-8.mp3
│   └── HAEA-General-9.mp3
└── troubleshooting/
    ├── HAEA-Welcome-Troubleshooting.mp3
    ├── HAEA-Trouble-1.mp3
    ├── HAEA-Trouble-2.mp3
    ├── HAEA-Trouble-3.mp3
    ├── HAEA-Trouble-4.mp3
    ├── HAEA-Trouble-5.mp3
    └── HAEA-Trouble-6.mp3
```

## 🎯 Features Ready for Production

✅ **Phone Interface**: Realistic number pad with call button  
✅ **Versioned Audio**: V1/V2 toggle for different IVR versions  
✅ **Smart Navigation**: # key works as hierarchical back button  
✅ **Audio Playback**: Supports both MP3 and WAV files  
✅ **Responsive Design**: Works on desktop and mobile  
✅ **Error Handling**: Graceful fallbacks for missing audio files  

## 🔧 Environment Variables (if needed)

No environment variables required for basic functionality.

## 📱 Testing After Deployment

1. **Test Call Flow**: Press Call → Listen to intro → Navigate menus
2. **Test Audio**: Verify all audio files play correctly
3. **Test Navigation**: Use # key to go back through menu levels
4. **Test Version Toggle**: Switch between V1 and V2
5. **Test Mobile**: Check responsiveness on mobile devices

## 🎵 Audio File Requirements

- **Format**: MP3 or WAV
- **Size**: Optimize for web (recommend < 1MB per file)
- **Quality**: 44.1kHz, 128kbps MP3 or equivalent
- **Naming**: Exact filenames as specified in the code

Your phone menu simulator is production-ready! 🎉
