#!/usr/bin/env node

// This is a workaround for the TypeScript file extension error
// It directly calls the Expo CLI without going through Node.js module resolution

const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

// Path to the Expo CLI executable
const expoCLIPath = path.resolve(__dirname, 'node_modules/.bin/expo');

// Get command line arguments
const args = process.argv.slice(2);

// Check if the Expo CLI exists
if (!fs.existsSync(expoCLIPath)) {
  console.error('Expo CLI not found. Make sure you have installed expo as a dependency.');
  process.exit(1);
}

// Spawn the Expo CLI process with the provided arguments
const expoProcess = spawn(expoCLIPath, args, {
  stdio: 'inherit',
  shell: true,
});

// Handle process exit
expoProcess.on('close', (code) => {
  process.exit(code);
});