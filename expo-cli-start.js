// Script to start Expo using the expo-cli package directly
console.log('Starting Expo using expo-cli package directly...');

const { spawn } = require('child_process');
const path = require('path');

// Try to use the local expo CLI from node_modules
try {
  // Path to the expo binary in node_modules
  const expoBin = path.join(__dirname, 'node_modules', '.bin', 'expo.cmd');
  
  console.log(`Using Expo CLI at: ${expoBin}`);
  
  // Spawn the process
  const expoProcess = spawn(expoBin, ['start'], {
    stdio: 'inherit',
    shell: true
  });
  
  // Handle process exit
  expoProcess.on('close', (code) => {
    console.log(`Expo process exited with code ${code}`);
    process.exit(code);
  });
} catch (error) {
  console.error('Error starting Expo:', error.message);
  process.exit(1);
}