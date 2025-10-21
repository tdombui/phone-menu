# Audio Files Directory

This directory should contain your IVR audio files organized by version in MP3 or WAV format.

## Directory Structure

```
public/audio/
├── v1/
│   ├── main/
│   │   └── HAEA-Welcome-Main.mp3
│   ├── general/
│   │   ├── HAEA-General-Menu.mp3
│   │   ├── HAEA-General-Account.mp3
│   │   ├── HAEA-General-Billing.mp3
│   │   ├── HAEA-General-Service.mp3
│   │   ├── HAEA-General-Tech.mp3
│   │   ├── HAEA-General-New.mp3
│   │   ├── HAEA-General-Payment.mp3
│   │   ├── HAEA-General-Outages.mp3
│   │   └── HAEA-General-Business.mp3
│   └── troubleshooting/
│       ├── HAEA-Troubleshooting-Menu.mp3
│       ├── HAEA-Troubleshooting-Internet.mp3
│       ├── HAEA-Troubleshooting-Phone.mp3
│       ├── HAEA-Troubleshooting-TV.mp3
│       ├── HAEA-Troubleshooting-Equipment.mp3
│       └── HAEA-Troubleshooting-Speed.mp3
└── v2/
    ├── main/
    │   └── HAEA-Welcome-Main.mp3
    ├── general/
    │   ├── HAEA-General-Menu.mp3
    │   ├── HAEA-General-Account.mp3
    │   ├── HAEA-General-Billing.mp3
    │   ├── HAEA-General-Service.mp3
    │   ├── HAEA-General-Tech.mp3
    │   ├── HAEA-General-New.mp3
    │   ├── HAEA-General-Payment.mp3
    │   ├── HAEA-General-Outages.mp3
    │   └── HAEA-General-Business.mp3
    └── troubleshooting/
        ├── HAEA-Troubleshooting-Menu.mp3
        ├── HAEA-Troubleshooting-Internet.mp3
        ├── HAEA-Troubleshooting-Phone.mp3
        ├── HAEA-Troubleshooting-TV.mp3
        ├── HAEA-Troubleshooting-Equipment.mp3
        └── HAEA-Troubleshooting-Speed.mp3
```

## Required Audio Files (for each version):

### Main Menu
- `HAEA-Welcome-Main.mp3` or `.wav` - Main welcome message

### General Menu
- `HAEA-General-Menu.mp3` or `.wav` - General menu introduction
- `HAEA-General-Account.mp3` or `.wav` - Account Information
- `HAEA-General-Billing.mp3` or `.wav` - Billing Questions
- `HAEA-General-Service.mp3` or `.wav` - Service Changes
- `HAEA-General-Tech.mp3` or `.wav` - Technical Support
- `HAEA-General-New.mp3` or `.wav` - New Service
- `HAEA-General-Payment.mp3` or `.wav` - Payment Options
- `HAEA-General-Outages.mp3` or `.wav` - Service Outages
- `HAEA-General-Business.mp3` or `.wav` - Business Services

### Troubleshooting Menu
- `HAEA-Troubleshooting-Menu.mp3` or `.wav` - Troubleshooting menu introduction
- `HAEA-Troubleshooting-Internet.mp3` or `.wav` - Internet Connection
- `HAEA-Troubleshooting-Phone.mp3` or `.wav` - Phone Service
- `HAEA-Troubleshooting-TV.mp3` or `.wav` - TV Service
- `HAEA-Troubleshooting-Equipment.mp3` or `.wav` - Equipment Issues
- `HAEA-Troubleshooting-Speed.mp3` or `.wav` - Speed Test

## File Format
- Supported formats: MP3, WAV
- Recommended: MP3 for smaller file sizes
- Ensure files are optimized for web playback
- The simulator will automatically try both .mp3 and .wav extensions

## Usage
1. Create the versioned directory structure as shown above
2. Place your audio files in the appropriate version folders
3. Use the version selector in the simulator to switch between v1 and v2
4. The simulator will automatically load and play the correct audio files based on the selected version

## Version Management
- V1: Legacy IVR system
- V2: Current IVR system (default)
- Version can only be changed when the call is in "idle" state
- Each version maintains its own complete set of audio files
