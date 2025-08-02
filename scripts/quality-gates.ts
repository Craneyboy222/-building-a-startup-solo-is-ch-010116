const { execSync } = require('child_process');
execSync('npm run lint && npm run test:coverage', { stdio: 'inherit' });