// Alternative approach to start Expo
console.log('Starting Expo with alternative approach...');

const { execSync } = require('child_process');

try {
  // Try to run npx expo start and capture output
  console.log('Running npx expo start...');
  const output = execSync('npx expo start', { 
    stdio: 'inherit',
    shell: true
  });
  
  console.log('Expo started successfully');
} catch (error) {
  console.error('Error starting Expo:', error.message);
  
  // Try with --clear flag if there was an error
  try {
    console.log('Trying with --clear flag...');
    execSync('npx expo start --clear', { 
      stdio: 'inherit',
      shell: true
    });
  } catch (clearError) {
    console.error('Error starting Expo with --clear flag:', clearError.message);
  }
}