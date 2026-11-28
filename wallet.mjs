import {createKeyPairSignerFromBytes} from '@solana/kit';

const formatError='Enter the Solana secret key as a JSON array of 64 bytes, each from 0 to 255.';

export async function signerFromSecret(value) {
  let bytes;
  let raw;
  try {
    if (typeof value!=='string' || value.length>2048) throw new Error();
    raw=JSON.parse(value);
    if (!Array.isArray(raw) || raw.length!==64 || !raw.every(n=>Number.isInteger(n) && n>=0 && n<=255)) throw new Error();
    bytes=Uint8Array.from(raw);
  } catch { throw new Error(formatError); }
  finally { if (Array.isArray(raw)) raw.fill(0); }
  try { return await createKeyPairSignerFromBytes(bytes); }
  catch { throw new Error('The private and public halves of the 64-byte secret key do not match.'); }
  finally { bytes.fill(0); }
}

async function requireStorage(storage) {
  if (!await storage.isAsyncEncryptionAvailable() ||
      (process.platform==='linux' && storage.getSelectedStorageBackend()==='basic_text')) {
    throw new Error('Protected OS storage is unavailable. Unlock the OS key store and try again.');
  }
}

export async function protectKey(value,storage) {
  const signer=await signerFromSecret(value);
  await requireStorage(storage);
  const ciphertext=await storage.encryptStringAsync(value);
  return {signer,ciphertext:ciphertext.toString('base64')};
}

export async function restoreKey(ciphertext,storage) {
  await requireStorage(storage);
  const {result,shouldReEncrypt}=await storage.decryptStringAsync(Buffer.from(ciphertext,'base64'));
  const signer=await signerFromSecret(result);
  return {signer,ciphertext:shouldReEncrypt?(await storage.encryptStringAsync(result)).toString('base64'):ciphertext};
}
