# Building XP Settle 0.2.1

A local companion app for SAGE C4 PTR Claim Stakes. Requires Node.js 22 or later.

1. Extract the ZIP and double-click **Start.cmd** on Windows. On macOS or Linux, run `node app.mjs --open` from the extracted folder.
2. Paste the public **C4 Player Profile** address and select **Check profile**.
3. Use **Start dry run** to keep checking while the app is running. Settings control the check interval and minimum XP per settlement.

The table estimates accrued Building XP from the stake's operating state and simulates each stake separately against the current shared allowance. A partial, zero, failed, or uncertain preview waits. The shared XP card shows the last recorded account balance. The simulation accounts for the refill.

## Auto Settle

**Main wallet on C4 PTR:** Close any running copy, then double-click **Start Main Wallet.cmd**. Type your English recovery phrase into the hidden terminal prompt and press Enter. The app keeps the derived signer in memory for this session. Closing the launcher ends the session. It never writes the phrase to settings or sends it to the RPC. A recovery phrase can also control accounts on other networks.

Select **Check profile**. The app verifies the public signing address against an unexpired authority on your selected C4 player profile. Choose **Enable Auto Settle** and check the wallet address in the confirmation. No Lancer wallet or separate permission grant is needed in this mode.

By default, the launcher uses the first Solana account at `m/44'/501'/0'/0'` and an empty BIP39 passphrase. For a different hardened account path, supply the public derivation path, for example:

```powershell
& ".\Start Main Wallet.cmd" --path "m/44'/501'/1'/0'"
```

On macOS or Linux, run `node app.mjs --main-wallet --open` in a terminal.

**Delegate mode:** Use an existing dedicated C4 PTR wallet with the SAGE **Manage Claim Stake** permission on your profile and enough testnet native currency for fees. This is a profile-wide Claim Stake permission. Launch from the extracted folder with:

```powershell
.\Start.cmd --signer "C:\path\to\ptr-delegate.json"
```

The file is a standard 64-byte Solana keypair JSON array. The app reads the key locally. Check your profile and select **Enable Auto Settle** when ready. Use **Pause** to stop new settlements. Auto Settle starts paused on each launch.

The app rechecks the best eligible stake before submitting at most one settlement per loop. A competing in-game action can change the shared allowance between simulation and execution. Actual outcomes appear under **Activity**. Settlement uses prepaid stake rent and a small transaction fee. Check the applicable Star Atlas permissions for unattended gameplay before enabling Auto Settle.

The app targets the current z.ink PTR deployment and supports the Claim Stake rent path in use there. A different deployment or rent catalog can require an app update. Crafting Habs are outside this version.

## Updates

Select **Update** in the top bar to check the latest stable GitHub release. Pause settlement before installing. The app verifies the release checksum, replaces its bundled runtime, and restarts paused when launched with the Windows launcher. Main wallet mode asks for the phrase again in the local terminal. Profile, rules and history stay in the app data directory.

## Source

The portable ZIP includes a self-contained `app.mjs` with the dashboard and updater. For development, run `npm ci`, then `npm start`. Run `npm test` for the settlement rule tests and `npm run build` to rebuild the launcher.
