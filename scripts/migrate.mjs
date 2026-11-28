// Delivered as app.mjs to installations of the former browser app.
import {access} from 'node:fs/promises';
import {join} from 'node:path';
import {installAndLaunch,launch} from '../update.mjs';
try {
  if (process.platform!=='win32') throw new Error('Use the desktop source on macOS or Linux.');
  const installed=join(process.env.LOCALAPPDATA,'Programs','Building XP Settle','Building XP Settle.exe');
  let exists=true;
  try { await access(installed); } catch { exists=false; }
  if (exists) await launch(installed);
  else {
    console.log('Downloading the Building XP Settle desktop installer…');
    await installAndLaunch('0.2.1');
  }
} catch (error) { console.error(error.message); process.exitCode=1; }
