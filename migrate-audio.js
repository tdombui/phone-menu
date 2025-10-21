#!/usr/bin/env node

/**
 * Audio Migration Script
 * 
 * This script helps migrate audio files from a flat structure to the new versioned structure.
 * 
 * Usage:
 * 1. Place your existing audio files in public/audio/flat/ (or update the sourceDir below)
 * 2. Run: node migrate-audio.js
 * 3. The script will copy files to the appropriate versioned directories
 */

const fs = require('fs');
const path = require('path');

// Configuration
const sourceDir = path.join(__dirname, 'public', 'audio', 'flat');
const targetBaseDir = path.join(__dirname, 'public', 'audio');

// File mapping - maps filename patterns to their target directories
const fileMapping = {
  'HAEA-Welcome-Main': 'main',
  'HAEA-General': 'general',
  'HAEA-Troubleshooting': 'troubleshooting'
};

// Versions to create
const versions = ['v1', 'v2'];

function ensureDirectoryExists(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`Created directory: ${dirPath}`);
  }
}

function copyFile(sourcePath, targetPath) {
  try {
    fs.copyFileSync(sourcePath, targetPath);
    console.log(`Copied: ${path.basename(sourcePath)} -> ${targetPath}`);
  } catch (error) {
    console.error(`Error copying ${sourcePath}:`, error.message);
  }
}

function migrateAudioFiles() {
  console.log('🎵 Starting audio file migration...\n');

  // Check if source directory exists
  if (!fs.existsSync(sourceDir)) {
    console.log(`❌ Source directory not found: ${sourceDir}`);
    console.log('Please create the directory and place your audio files there first.');
    return;
  }

  // Get all audio files from source directory
  const files = fs.readdirSync(sourceDir).filter(file => 
    file.endsWith('.mp3') || file.endsWith('.wav')
  );

  if (files.length === 0) {
    console.log(`❌ No audio files found in: ${sourceDir}`);
    return;
  }

  console.log(`Found ${files.length} audio files to migrate:\n`);

  // Process each file
  files.forEach(file => {
    const sourcePath = path.join(sourceDir, file);
    const filename = path.parse(file).name; // Remove extension

    // Determine target category
    let category = 'main'; // default
    for (const [pattern, cat] of Object.entries(fileMapping)) {
      if (filename.includes(pattern)) {
        category = cat;
        break;
      }
    }

    // Copy to each version
    versions.forEach(version => {
      const targetDir = path.join(targetBaseDir, version, category);
      const targetPath = path.join(targetDir, file);

      ensureDirectoryExists(targetDir);
      copyFile(sourcePath, targetPath);
    });

    console.log(''); // Empty line for readability
  });

  console.log('✅ Migration completed!');
  console.log('\nNext steps:');
  console.log('1. Verify the files are in the correct locations');
  console.log('2. Update v1 and v2 files as needed (they are currently identical)');
  console.log('3. Remove the flat directory if everything looks good');
  console.log('4. Test the simulator with both versions');
}

// Run the migration
migrateAudioFiles();
