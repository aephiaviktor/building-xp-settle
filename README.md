# Building XP Settle

A Windows desktop app for settling Building XP on Star Atlas C4 PTR Claim Stakes.

## Install and configure

Download **Building-XP-Settle-Setup.exe** from [the latest GitHub release](https://github.com/aephiaviktor/building-xp-settle/releases/latest). Version 0.2.1 users can also choose **Update** to start Windows Setup. Close any older running instance before launching the desktop app.

1. Open **Settings**, enter your public **C4 Player Profile** and select **Save & check profile**.
2. For Auto Settle, enter your Solana **secret key** as a bracketed JSON array of 32 bytes and select **Save key**. Only the public address appears after saving. Electron safeStorage encrypts the key for the local OS account. **Remove saved key** clears the saved credential.
3. Open **Claim Stakes**. Use **Start dry run** to preview settlements, or **Enable Auto Settle** after the app verifies your wallet's authority. Auto Settle starts paused each time the app opens.

Main wallets and delegates with the SAGE Manage Claim Stake permission are supported. Dry runs require only the player profile. The Windows app retains the previous version's profile, rules, activity and pending transaction in the same settings directory.

## Settlement and updates

The table estimates accrued Building XP from each stake's operating state and simulates each stake against the shared allowance. Auto Settle packs eligible stakes into one transaction, considering smaller qualifying payouts first. It simulates the batch against the shared budget, removes stakes that fall below the per-stake minimum, and simulates again before signing. Partial payouts qualify and can consume unpaid accrual. After recording a settlement result, Auto Settle waits the configured check interval before considering another batch. Activity timestamps show when the app recorded each result. Activity shows actual payouts when the transaction logs are available. The app currently handles the C4 PTR Claim Stake rent path.

Select **Update** to check GitHub for new versions. Pause settlement before installing. The app verifies the installer's SHA-256 digest before launching Windows Setup.

## Development

Use Node.js 22.12 or later. Run `npm ci`, then `npm start` for Electron. Run `npm test` for the unit tests and `npm run build` for the bundled desktop files. The Windows release workflow installs the packaged application and tests key entry, encryption, restoration and removal using a disposable key.
