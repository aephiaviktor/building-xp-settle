import {createInterface} from 'node:readline/promises';
import {Writable} from 'node:stream';
import {mnemonicToSeedSync,validateMnemonic} from '@scure/bip39';
import {wordlist} from '@scure/bip39/wordlists/english';
import {HDKey} from 'micro-key-producer/slip10.js';
import {createKeyPairSignerFromPrivateKeyBytes} from '@solana/kit';

export const DEFAULT_PATH = "m/44'/501'/0'/0'";

export async function signerFromPhrase(phrase,path=DEFAULT_PATH) {
  if (!/^m\/44'\/501'(?:\/(?:0|[1-9][0-9]{0,9})'){0,3}$/.test(path)) {
    throw new Error('Use a hardened Solana account path beginning with m/44\'/501\'.');
  }
  const words=phrase.trim().normalize('NFKD').split(/\s+/u).join(' ');
  if (words.length>512 || !validateMnemonic(words,wordlist)) {
    throw new Error('Check the spelling and order of the English recovery words.');
  }
  const seed=mnemonicToSeedSync(words);
  const master=HDKey.fromMasterSeed(seed);
  let child;
  try {
    child=master.derive(path);
    return await createKeyPairSignerFromPrivateKeyBytes(child.privateKey);
  } finally {
    seed.fill(0);
    master.privateKey.fill(0);
    master.chainCode.fill(0);
    child?.privateKey.fill(0);
    child?.chainCode.fill(0);
  }
}

export async function promptForWallet(path=DEFAULT_PATH) {
  if (!process.stdin.isTTY || !process.stdout.isTTY) throw new Error('Open the main wallet launcher in an interactive terminal.');
  const silent=new Writable({write(_chunk,_encoding,done){done();}});
  const term=createInterface({input:process.stdin,output:silent,terminal:true,historySize:0});
  const abort=new AbortController();
  term.once('SIGINT',()=>abort.abort());
  term.once('close',()=>abort.abort());
  try {
    process.stdout.write(`C4 PTR main wallet · ${path}\nEnter the recovery phrase on this computer (input hidden), then press Enter: `);
    return await signerFromPhrase(await term.question('',{signal:abort.signal}),path);
  } finally {
    term.close();
    silent.end();
    process.stdout.write('\n');
  }
}
