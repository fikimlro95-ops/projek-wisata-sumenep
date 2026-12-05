const { spawn } = require('child_process');

const pinggy = spawn('ssh', ['-p', '443', '-R0:localhost:8000', 'qr@a.pinggy.io', '-o', 'StrictHostKeyChecking=no']);

pinggy.stdout.on('data', (data) => {
  console.log(`stdout: ${data}`);
});

pinggy.stderr.on('data', (data) => {
  console.log(`stderr: ${data}`);
});

pinggy.on('close', (code) => {
  console.log(`child process exited with code ${code}`);
});
