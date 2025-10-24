import { copyFile, readdir, mkdir } from 'fs/promises';
import { join, dirname } from 'path';

const SYSTEM_INSTALL_PATH = process.env.SYSTEM_INSTALL_PATH || 'C:\\Users\\HP-i5\\AppData\\Local\\Staff Newsletter Platform';
const DIST_PATH = 'dist';

async function ensureDir(filePath) {
  try {
    await mkdir(dirname(filePath), { recursive: true });
  } catch (err) {
    if (err.code !== 'EEXIST') throw err;
  }
}

async function copyDir(src, dest) {
  try {
    await mkdir(dest, { recursive: true });
    const files = await readdir(src, { withFileTypes: true });
    
    for (const file of files) {
      const srcPath = join(src, file.name);
      const destPath = join(dest, file.name);
      
      if (file.isDirectory()) {
        await copyDir(srcPath, destPath);
      } else {
        await ensureDir(destPath);
        await copyFile(srcPath, destPath);
        console.log(`✓ Copied: ${srcPath} → ${destPath}`);
      }
    }
  } catch (err) {
    console.error(`✗ Failed to copy ${src}:`, err.message);
  }
}

async function syncBuild() {
  console.log('🔄 Syncing built files to system installation...');
  await copyDir(DIST_PATH, SYSTEM_INSTALL_PATH);
  console.log('✅ Build sync complete!');
}

syncBuild();