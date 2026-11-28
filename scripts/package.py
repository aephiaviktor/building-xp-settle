"""Build the portable ZIP using the same runtime distributed by the updater."""
import json
import pathlib
import zipfile

root = pathlib.Path(__file__).resolve().parent.parent
version = json.loads((root / "package.json").read_text())["version"]
out = root / "dist"
out.mkdir(exist_ok=True)
with zipfile.ZipFile(out / f"Building-XP-Settle-{version}.zip", "w", zipfile.ZIP_DEFLATED) as archive:
    for name in ("Start.cmd", "Start Main Wallet.cmd", "app.mjs", "README.md", "THIRD-PARTY-LICENSES.txt"):
        archive.write(root / name, f"Building-XP-Settle/{name}")
