// Debug script to see what's happening when Expo starts
console.log('Starting Expo in debug mode...');

const { spawn } = require('child_process');

// Use npx to run the local expo CLI with --verbose flag
const expoProcess = spawn('npx', ['expo', 'start', '--verbose'], {
  stdio: 'inherit',
  shell: true
});

// Handle process exit
expoProcess.on('close', (code) => {
  console.log(`Expo process exited with code ${code}`);
  if (code !== 0) {
    console.log('Expo encountered an error. Try running with --clear flag to clear cache.');
  }
  process.exit(code);
});