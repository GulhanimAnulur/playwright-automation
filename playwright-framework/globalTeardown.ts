import fs from 'fs';
import path from 'path';
import { AppConstants } from './constants/AppConstants';

function findVideoFiles(dir: string, found: string[] = []): string[] {
  if (!fs.existsSync(dir)) {
    return found;
  }

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      findVideoFiles(fullPath, found);
    } else if (entry.name === 'video.webm') {
      found.push(fullPath);
    }
  }

  return found;
}

export default async function globalTeardown(): Promise<void> {
  const runId = new Date().toISOString().replace(/[:.]/g, '-');
  const runDir = path.join(AppConstants.VIDEOS_FOLDER, runId);
  const latestDir = path.join(AppConstants.VIDEOS_FOLDER, 'latest');

  const videoFiles = findVideoFiles(AppConstants.TEST_RESULTS_FOLDER);
  if (videoFiles.length === 0) {
    return;
  }

  fs.mkdirSync(runDir, { recursive: true });

  const manifest: { test: string; file: string }[] = [];

  for (const sourcePath of videoFiles) {
    const testFolder = path.basename(path.dirname(sourcePath));
    const fileName = `${testFolder}.webm`;
    const destPath = path.join(runDir, fileName);
    fs.copyFileSync(sourcePath, destPath);
    manifest.push({ test: testFolder, file: fileName });
  }

  fs.writeFileSync(path.join(runDir, 'manifest.json'), JSON.stringify(manifest, null, 2));
  fs.writeFileSync(
    path.join(AppConstants.VIDEOS_FOLDER, 'latest-run.txt'),
    `${runId}\nArchived ${manifest.length} video(s) to videos/${runId}/\n`
  );

  fs.rmSync(latestDir, { recursive: true, force: true });
  fs.cpSync(runDir, latestDir, { recursive: true });
}
