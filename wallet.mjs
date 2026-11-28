import {createKeyPairSignerFromPrivateKeyBytes,getBase58Decoder} from '@solana/kit';

const formatError='Enter the Solana secret key as a JSON array of 32 bytes, each from 0 to 255.';

function parseBytes(value,allowLegacy=false) {
  let raw;
  try {
    if (typeof value!=='string' || value.length>2048) throw new Error();
    raw=JSON.parse(value);
    if (!Array.isArray(raw) || !(raw.length===32 || (allowLegacy && raw.length===64)) ||
        !raw.every(byte=>Number.isInteger(byte) && byte>=0 && byte<=255)) throw new Error();
    return Uint8Array.from(raw);
  } catch { throw new Error(formatError); }
  finally { if (Array.isArray(raw)) raw.fill(0); }
}

export async function signerFromSecret(value) {
  const bytes=parseBytes(value);
  try { return await createKeyPairSignerFromPrivateKeyBytes(bytes); }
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
  const bytes=parseBytes(result,true);
  try {
    const privateBytes=bytes.subarray(0,32);
    const signer=await createKeyPairSignerFromPrivateKeyBytes(privateBytes);
    if (bytes.length===64 && signer.address!==getBase58Decoder().decode(bytes.subarray(32))) {
      throw new Error('The saved keypair has a mismatched public address.');
    }
    if (bytes.length===64 || shouldReEncrypt) {
      const canonical=JSON.stringify([...privateBytes]);
      ciphertext=(await storage.encryptStringAsync(canonical)).toString('base64');
    }
    return {signer,ciphertext};
  } finally { bytes.fill(0); }
}
