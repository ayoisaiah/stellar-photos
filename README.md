<p align="left">
   <img src="https://ik.imagekit.io/turnupdev/stellar-banner_NTy94-aRV.png" width="400" alt="Stellar Photos">
</p>

# Beautiful hi-res photos in your browser tabs!

Experience a beautiful high-resolution photo every time you open a new browser tab. Enjoy photography from Unsplash, satellite views from Google Earth View, public-domain treasures from Smithsonian Open Access, or your own local photo folders.

![Screenshot of Stellar Photos](docs/images/1.png)

## Install Stellar Photos

| Chrome                                                                                                                                                                                                                                   | Firefox                                                                                                                                                                                                           | Edge                                                                                                                                                                                                                                                        |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <a href="https://chromewebstore.google.com/detail/stellar-photos/dgjeipdebjigeaanhogpdjdjigogpjmo"><img width="100" src="https://github.com/alrra/browser-logos/raw/master/src/chrome/chrome_256x256.png" alt="Chrome browser logo"></a> | <a href="https://addons.mozilla.org/en-US/firefox/addon/stellar-photos/"><img width="100" src="https://github.com/alrra/browser-logos/raw/master/src/firefox/firefox_256x256.png" alt="Firefox browser logo"></a> | <a href="https://microsoftedge.microsoft.com/addons/detail/stellar-photos/oifbedjcmofkjgmjakgbppkocdfpjpjg"><img width="100" src="https://cdnjs.cloudflare.com/ajax/libs/browser-logos/69.0.4/edge/edge_256x256.png" alt="Microsoft Edge browser logo"></a> |

## Main features

- **Multiple Photo Sources**: Choose from Unsplash photography, Google Earth View satellite imagery, Smithsonian Open Access collections, or your local folders.
- **Custom Rotation Schedules**: Rotate photos on every new tab, every 15 minutes, hourly, daily, or pause rotation whenever you want.
- **Pin Photos**: Keep your favorite photo pinned across tabs with a single click or keyboard shortcut (`P`).
- **History Navigation**: Browse through your 10 most recent photos using on-screen controls, arrow keys, or mouse wheel scrolling.
- **Photo & Camera Details**: View photographer profiles, EXIF camera specifications (camera model, shutter speed, aperture, focal length, ISO), or satellite telemetry (coordinates, elevation, Google Maps links).
- **Display Modes & Motion**: Customise display scaling (Cover or Contain with blurred backdrop) and toggle subtle zoom motion.
- **Instant Local Caching**: Opens new tabs instantly from an offline cache with zero lag.

## Screenshots

![Screenshot of Stellar Photos on Google Chrome showing history pane](docs/images/4.png)

![Screenshot of Stellar Photos showing photo information](docs/images/5.png)

![Screenshot of Stellar Photos showing Google Earth View settings](docs/images/2.png)

![Screenshot of Stellar Photos showing Unsplash settings](docs/images/3.png)

## Supported Browsers

Compatible with modern desktop releases of Google Chrome, Mozilla Firefox, Microsoft Edge, Brave, Vivaldi, Opera, and other Chromium-based browsers.

## Development

Stellar Photos is built with TypeScript, [Lit](https://lit.dev/), and [WXT](https://wxt.dev/).

### Setup & Commands

1. **Install dependencies and configure API keys**:

   ```bash
   npm install
   cp .env.example .env  # set UNSPLASH_ACCESS_KEY and SMITHSONIAN_API_KEY
   ```

2. **Development mode**:

   ```bash
   npm run chrome:dev   # or npm run firefox:dev
   ```

3. **Production build**:

   ```bash
   npm run build        # builds dist/chrome and dist/firefox
   npm run lint:firefox # lint dist/firefox with web-ext
   ```

4. **Code quality & tests**:
   ```bash
   npm run check        # run Biome linter and formatter checks (npm run check:fix to auto-fix)
   npm run typecheck    # run TypeScript compiler check
   npm test             # run full Vitest suite (unit + build tests)
   npm run test:unit    # run fast unit tests only (npm run test:watch for watch mode)
   ```

### Browser tests

```bash
npx playwright install chromium  # once; add --with-deps on Linux CI
npm run test:e2e                 # build and run the Playwright E2E suite
npm run test:e2e:only            # re-run Playwright without rebuilding
npm run test:e2e:ui              # open Playwright UI mode without rebuilding
npm run test:e2e -- --headed     # watch tests in Chromium
```

Playwright loads the built extension from `.wxt-e2e-dist` into an isolated
Chromium profile for each test, using recorded API and image fixtures so the
suite runs offline with no API keys required. Regular builds in `dist` are
untouched. Vitest remains the unit and build test runner (`npm test`).

## Contribute

Bug reports, feature requests, and pull requests are welcome! See [CONTRIBUTING.md](https://github.com/ayoisaiah/stellar-photos/blob/master/CONTRIBUTING.md) for guidelines.

## Credits & License

- Powered by [Unsplash](https://unsplash.com/developers), [Google Earth View](https://earthview.withgoogle.com/), and [Smithsonian Open Access](https://www.si.edu/openaccess).
- Created by [Ayooluwa Isaiah](https://github.com/ayoisaiah) and released under the [MIT License](http://opensource.org/licenses/MIT).
