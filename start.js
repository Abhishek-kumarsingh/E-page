// This is a workaround for the TypeScript file extension error
// It directly calls the Expo CLI without going through Node.js module resolution

const { spawn } = require('child_process');
const path = require('path');

// Path to the Expo CLI executable
const expoCLIPath = path.resolve(__dirname, 'node_modules/.bin/expo');

// Spawn the Expo CLI process with the start command
const expoProcess = spawn(expoCLIPath, ['start'], {
  stdio: 'inherit',
  shell: true,
});

// Handle process exit
expoProcess.on('close', (code) => {
  process.exit(code);
});