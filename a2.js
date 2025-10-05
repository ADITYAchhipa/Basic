const { exec } = require('child_process');

// Open terminal (cross-platform)
exec('start cmd', (err, stdout, stderr) => {
    if (err) {
        console.error(err);
        return;
    }
    console.log(stdout);
});
