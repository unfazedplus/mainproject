import { watch } from 'fs';
import { copyFile, mkdir } from 'fs/promises';
import { dirname, join } from 'path';

const SYSTEM_INSTALL_PATH = process.env.SYSTEM_INSTALL_PATH || 'C:\\Program Files\\mainproject';
const SOURCE_DIRS = ['src', 'public'];

async function ensureDir(filePath) {
  try {
    await mkdir(dirname(filePath), { recursive: true });
  } catch (err) {
    if (err.code !== 'EEXIST') throw err;
  }
}

async function syncFile(sourcePath, targetPath) {
  try {
    await ensureDir(targetPath);
    await copyFile(sourcePath, targetPath);
    console.log(`✓ Synced: ${sourcePath} → ${targetPath}`);
  } catch (err) {
    console.error(`✗ Failed to sync ${sourcePath}:`, err.message);
  }
}

function startWatcher() {
  SOURCE_DIRS.forEach(dir => {
    watch(dir, { recursive: true }, (eventType, filename) => {
      if (filename && (filename.endsWith('.tsx') || filename.endsWith('.ts') || filename.endsWith('.css') || filename.endsWith('.html'))) {
        const sourcePath = join(dir, filename);
        const targetPath = join(SYSTEM_INSTALL_PATH, dir, filename);
        syncFile(sourcePath, targetPath);
      }
    });
  });
  
  console.log(`🔄 Watching ${SOURCE_DIRS.join(', ')} for changes...`);
  console.log(`📁 System path: ${SYSTEM_INSTALL_PATH}`);
}

startWatcher();