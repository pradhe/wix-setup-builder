# WiX setup builder

A browser-based form that writes WiX installer projects. Everything runs in the browser, and no files are uploaded.

## What it does

- Creates `Package.wxs`, `.wixproj` and `build.cmd` from a form
- Opens existing setups: `.msi`, `.vdproj`, or `.wxs` with its `.wixproj`, `.wxi` and `.wxl` files
- Keeps the old UpgradeCode, so new versions replace installed ones
- Lists anything it could not carry over from an existing setup

## Use it

See the [user guide](https://pradhe.github.io/wix-setup-builder/guide.html) for full instructions.

1. Open the page and fill in the form, or choose **Open existing setup**.
2. Download the project zip and unzip it on a Windows PC with the .NET SDK.
3. Check that your app is in the `publish` folder. It is already there if you used **Choose folder**.
4. Run `build.cmd`, or `build.cmd 1.0.1` to set a new version. A folder opens with the `.msi` selected.

Works with WiX 6 and WiX 7. WiX 7 needs its [EULA](https://docs.firegiant.com/wix/osmf/) accepted before it builds.

## Not supported yet

Windows services, environment variables, file types and `setup.exe` bundles.

## Run locally

Open `index.html` in a browser. There is no build step.

## Host on GitHub Pages

In the repository, open **Settings > Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`.
