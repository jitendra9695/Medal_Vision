const { spawn } = require('child_process');
const path = require('path');

function startMLApi() {
  console.log('🚀 Starting ML API...');
  
  const mlApiProcess = spawn('python', ['ml_api.py'], {
    cwd: __dirname,
    stdio: 'pipe'
  });

  mlApiProcess.stdout.on('data', (data) => {
    console.log(`🤖 ML API: ${data.toString().trim()}`);
  });

  mlApiProcess.stderr.on('data', (data) => {
    console.error(`❌ ML API Error: ${data.toString().trim()}`);
  });

  mlApiProcess.on('close', (code) => {
    console.log(`🔴 ML API process exited with code ${code}`);
  });

  return mlApiProcess;
}

module.exports = { startMLApi };