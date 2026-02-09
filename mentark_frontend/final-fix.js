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

        // Final standard: ease: "easeOut" as any
        // Remove any variations like "easeOut" as any as const or "easeOut" as const
        if (content.includes('"easeOut" as any as const')) {
            content = content.replace(/"easeOut" as any as const/g, '"easeOut" as any');
            needsUpdate = true;
        }

        if (content.match(/ease:\s*"easeOut"(?!\s+as\s+any)/)) {
            content = content.replace(/ease:\s*"easeOut"/g, 'ease: "easeOut" as any');
            needsUpdate = true;
        }

        if (needsUpdate) {
            console.log(`Finalizing syntax: ${filePath}`);
            fs.writeFileSync(filePath, content);
        }
    }
});
