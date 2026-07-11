const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const srcDir = __dirname;
const distDir = path.join(srcDir, 'dist');

function copyRecursiveSync(src, dest) {
  const exists = fs.existsSync(src);
  const stats = exists && fs.statSync(src);
  const isDirectory = exists && stats.isDirectory();
  if (isDirectory) {
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest, { recursive: true });
    }
    fs.readdirSync(src).forEach((childItemName) => {
      if ([
        '.git', 
        'dist', 
        'node_modules', 
        'keys.json', 
        'generate_key.js', 
        'obfuscate.js',
        'LICENSE_GENERATION.md'
      ].includes(childItemName)) {
        return;
      }
      copyRecursiveSync(path.join(src, childItemName), path.join(dest, childItemName));
    });
  } else {
    fs.copyFileSync(src, dest);
  }
}

// Recursively walks the directory and applies string replacement to all text files
function replaceInFiles(dir, oldVal, newVal) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filePath = path.join(dir, file);
    const stats = fs.statSync(filePath);
    
    if (stats.isDirectory()) {
      replaceInFiles(filePath, oldVal, newVal);
    } else if (stats.isFile() && /\.(js|json|html|css|txt)$/i.test(file)) {
      let content = fs.readFileSync(filePath, 'utf8');
      if (content.includes(oldVal)) {
        // Simple global replacement
        content = content.split(oldVal).join(newVal);
        fs.writeFileSync(filePath, content, 'utf8');
      }
    }
  }
}

async function runObfuscation() {
  console.log(`Creating production build in '${distDir}' directory...`);
  
  if (fs.existsSync(distDir)) {
    console.log("Cleaning old dist directory...");
    fs.rmSync(distDir, { recursive: true, force: true });
  }

  console.log("Copying files to dist...");
  copyRecursiveSync(srcDir, distDir);

  // Define renaming mapping (scrambles standard filenames to blend in)
  const fileRenames = [
    { oldPath: 'worker.js', newPath: 'sw_core.js' },
    { oldPath: 'client/license.js', newPath: 'client/utils_core.js' },
    { oldPath: 'client/loader.js', newPath: 'client/init_core.js' },
    { oldPath: 'client/bridge.js', newPath: 'client/conn_core.js' },
    { oldPath: 'client/runtime.js', newPath: 'client/ui_core.js' },
    { oldPath: 'client/runtime.css', newPath: 'client/ui_style.css' }
  ];

  console.log("Renaming internal component files and updating references...");
  
  // 1. Perform string replacements in all code files first
  for (const rename of fileRenames) {
    console.log(`Replacing references: ${rename.oldPath} -> ${rename.newPath}`);
    replaceInFiles(distDir, rename.oldPath, rename.newPath);
  }

  // 2. Perform the physical file renames
  for (const rename of fileRenames) {
    const fullOldPath = path.join(distDir, rename.oldPath);
    const fullNewPath = path.join(distDir, rename.newPath);
    
    if (fs.existsSync(fullOldPath)) {
      // Ensure target directory exists (e.g. client/)
      fs.mkdirSync(path.dirname(fullNewPath), { recursive: true });
      fs.renameSync(fullOldPath, fullNewPath);
      console.log(`Physically renamed: ${rename.oldPath} -> ${rename.newPath}`);
    }
  }

  // The new filenames that javascript-obfuscator needs to process
  const filesToObfuscate = [
    'sw_core.js',
    'client/utils_core.js',
    'modules/popup-DKsE9797.js'
  ];

  console.log("Installing/running javascript-obfuscator...");
  for (const file of filesToObfuscate) {
    const targetPath = path.join(distDir, file);
    if (!fs.existsSync(targetPath)) {
      console.warn(`Warning: File not found for obfuscation: ${targetPath}`);
      continue;
    }

    console.log(`Obfuscating ${file}...`);
    try {
      execSync(`npx -y javascript-obfuscator "${targetPath}" --output "${targetPath}" --compact true --control-flow-flattening false --string-array true --string-array-encoding rc4 --string-array-threshold 0.75`, {
        stdio: 'inherit',
        cwd: srcDir
      });
      console.log(`Successfully obfuscated ${file}`);
    } catch (err) {
      console.error(`Failed to obfuscate ${file}:`, err.message);
    }
  }

  console.log("\nBuild finished! Obfuscated, production-ready extension is in:", distDir);
}

runObfuscation().catch(console.error);
