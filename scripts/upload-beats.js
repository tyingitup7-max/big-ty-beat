import fs from 'fs';
import path from 'path';
import { uploadBeatFile } from '../lib/blob.js';

// Utility to load .env.local into process.env (for local dev scripts)
function loadDotEnv(dotEnvPath) {
  if (!fs.existsSync(dotEnvPath)) return;
  const content = fs.readFileSync(dotEnvPath, 'utf8');
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const [key, ...rest] = trimmed.split('=');
    const value = rest.join('=').trim();
    if (key && value && process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
}

loadDotEnv(path.resolve(process.cwd(), '.env.local'));

const REQUIRED_ENV = ['BLOB_READ_WRITE_TOKEN'];
for (const key of REQUIRED_ENV) {
  if (!process.env[key]) {
    console.error(`Missing required environment variable: ${key}`);
    process.exit(1);
  }
}

const beatFiles = await import('../data/beat-files.js').then((mod) => mod.beatFiles);

const audioFolder = path.resolve(process.cwd(), 'public', 'audio');

function findAudioFile(beatName) {
  const slug = beatName.toLowerCase().replace(/\s+/g, '-');
  const candidate = path.join(audioFolder, `${slug}.mp3`);
  if (fs.existsSync(candidate)) return candidate;

  // Fallback: pick any mp3 in the folder
  const allMp3 = fs.readdirSync(audioFolder).filter((f) => f.toLowerCase().endsWith('.mp3'));
  if (allMp3.length > 0) return path.join(audioFolder, allMp3[0]);

  throw new Error(`No audio files found in ${audioFolder}`);
}

async function main() {
  console.log('📤 Uploading beat files to Vercel Blob...');
  for (const beatName of Object.keys(beatFiles)) {
    const sourceFile = findAudioFile(beatName);
    const fileBuffer = fs.readFileSync(sourceFile);

    for (const licenseType of Object.keys(beatFiles[beatName])) {
      try {
        const result = await uploadBeatFile(beatName, licenseType, fileBuffer, {
          access: 'public',
        });
        console.log(`✅ Uploaded ${beatName} (${licenseType}) -> ${result.url}`);
      } catch (err) {
        console.error(`❌ Failed to upload ${beatName} (${licenseType}):`, err.message);
      }
    }
  }
  console.log('✅ Upload complete');
}

main().catch((error) => {
  console.error('Upload script failed:', error);
  process.exit(1);
});
