const fs = require('fs');
const path = require('path');

function walk(dir, callback) {
    fs.readdirSync(dir).forEach(f => {
        let dirPath = path.join(dir, f);
        let isDirectory = fs.statSync(dirPath).isDirectory();
        isDirectory ? walk(dirPath, callback) : callback(path.join(dir, f));
    });
};

walk('src/app', (filePath) => {
    if (filePath.endsWith('.tsx')) {
        let content = fs.readFileSync(filePath, 'utf8');
        let needsUpdate = false;

        // Fix double casting or incorrect casting
        if (content.includes('as any as const')) {
            content = content.replace(/as any as const/g, 'as any');
            needsUpdate = true;
        }

        // Ensure ease is always cast to any if defined as a string
        if (content.match(/ease:\s*"easeOut"(?!\s+as)/)) {
            content = content.replace(/ease:\s*"easeOut"/g, 'ease: "easeOut" as any');
            needsUpdate = true;
        }

        if (needsUpdate) {
            console.log(`Fixing syntax: ${filePath}`);
            fs.writeFileSync(filePath, content);
        }
    }
});
