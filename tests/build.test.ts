import { spawnSync } from "node:child_process";
import {
  mkdir,
  readdir,
  readFile,
  rm,
  rmdir,
  stat,
  writeFile,
} from "node:fs/promises";

import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import config from "../wxt.config";

const TEST_OUT_DIR = ".wxt-test-dist";
const DIST_SENTINEL = "dist/.build-test-sentinel";
let distExisted = false;

beforeAll(async () => {
  distExisted = await stat("dist").then(
    () => true,
    () => false,
  );
  await mkdir("dist", { recursive: true });
  await writeFile(DIST_SENTINEL, "preserve");
});

afterAll(async () => {
  await rm(TEST_OUT_DIR, { recursive: true, force: true });
  await expect(readFile(DIST_SENTINEL, "utf8")).resolves.toBe("preserve");
  await rm(DIST_SENTINEL);
  if (!distExisted) await rmdir("dist");
});

describe("browser packages", () => {
  it.each(["chrome", "firefox"])(
    "builds a self-contained %s package",
    async (browser) => {
      const result = spawnSync(
        process.execPath,
        [
          "node_modules/wxt/bin/wxt.mjs",
          "build",
          "--browser",
          browser,
          "--mv3",
        ],
        {
          cwd: process.cwd(),
          env: {
            ...process.env,
            SMITHSONIAN_API_KEY: "test-smithsonian-key",
            STELLAR_OUT_DIR: TEST_OUT_DIR,
            UNSPLASH_ACCESS_KEY: "test-sentinel-key",
          },
          encoding: "utf8",
        },
      );
      expect(result.status).toBe(0);
      expect(result.stderr).not.toContain("ERROR");
      const root = `${TEST_OUT_DIR}/${browser}`;
      await expect(stat(`${root}/background.js`)).resolves.toBeTruthy();

      const page = await readFile(`${root}/newtab.html`, "utf8");
      const stylesheet = page.match(
        /href="\/(assets\/newtab-[^"]+\.css)"/,
      )?.[1];
      expect(stylesheet).toBeDefined();
      await expect(stat(`${root}/${stylesheet}`)).resolves.toBeTruthy();
      expect(page).toMatch(
        /<script type="module" crossorigin src="\/chunks\/newtab-[^"]+\.js"><\/script>/,
      );
      expect(page).toContain("<stellar-app></stellar-app>");

      const chunks = await readdir(`${root}/chunks`);
      const mainChunk = chunks.find(
        (file) => file.startsWith("newtab-") && file.endsWith(".js"),
      );
      const panelsChunk = chunks.find(
        (file) => file.startsWith("panels-") && file.endsWith(".js"),
      );
      expect(mainChunk).toBeDefined();
      expect(panelsChunk).toBeDefined();

      const mainBundle = await readFile(`${root}/chunks/${mainChunk}`, "utf8");
      expect(mainBundle).toContain("stellar-app");
      expect(mainBundle).toContain("stellar-empty-state");
      expect(mainBundle).toContain("Your first photo is on its way.");
      expect(mainBundle).not.toContain("stellar-tag-input");

      const panelsBundle = await readFile(
        `${root}/chunks/${panelsChunk}`,
        "utf8",
      );
      expect(panelsBundle).toContain("stellar-tag-input");
      expect(panelsBundle).toContain("stellar-settings-drawer");
      expect(panelsBundle).toContain("stellar-photo-info");
      expect(panelsBundle).toContain("stellar-history-panel");

      const manifest = JSON.parse(
        await readFile(`${root}/manifest.json`, "utf8"),
      );
      expect(manifest.background).toEqual(
        browser === "chrome"
          ? { service_worker: "background.js" }
          : { scripts: ["background.js"] },
      );
      expect(manifest.manifest_version).toBe(3);
      expect(manifest.chrome_url_overrides).toEqual({ newtab: "newtab.html" });
      if (browser === "chrome") {
        expect(manifest.minimum_chrome_version).toBe("150");
      } else {
        expect(manifest.browser_specific_settings.gecko).toMatchObject({
          id: "stellar@stellarapp.photos",
          strict_min_version: "153.0",
          data_collection_permissions: {
            required: ["none"],
          },
        });
      }

      await expect(stat(`${root}/48.png`)).resolves.toBeTruthy();
      await expect(stat(`${root}/64.png`)).resolves.toBeTruthy();
      await expect(stat(`${root}/128.png`)).resolves.toBeTruthy();
      await expect(stat(`${root}/256.png`)).rejects.toThrow();
      await expect(stat(`${root}/map.svg`)).rejects.toThrow();
      await expect(stat(`${root}/index.d.ts`)).rejects.toThrow();

      const bundle = await readFile(`${root}/background.js`, "utf8");
      expect(bundle).not.toContain('from "');
      expect(bundle).not.toContain("old/");
      expect(bundle).toContain("test-sentinel-key");
      expect(bundle).toContain("test-smithsonian-key");
      expect(bundle).not.toContain("__SMITHSONIAN_API_KEY__");
      expect(bundle).not.toContain("__UNSPLASH_ACCESS_KEY__");
    },
  );

  it.each(["development", "production"] as const)(
    "refuses a %s build without an Unsplash key",
    (mode) => {
      vi.stubEnv("STELLAR_ENV_FILE", ".missing-test-env");

      try {
        expect(() =>
          config.vite?.({
            browser: "chrome",
            command: mode === "development" ? "serve" : "build",
            manifestVersion: 3,
            mode,
          }),
        ).toThrow("UNSPLASH_ACCESS_KEY is required");
      } finally {
        vi.unstubAllEnvs();
      }
    },
  );

  it.each(["development", "production"] as const)(
    "refuses a %s build without a Smithsonian key",
    (mode) => {
      vi.stubEnv("UNSPLASH_ACCESS_KEY", "test-key");
      vi.stubEnv("SMITHSONIAN_API_KEY", " ");

      try {
        expect(() =>
          config.vite?.({
            browser: "chrome",
            command: mode === "development" ? "serve" : "build",
            manifestVersion: 3,
            mode,
          }),
        ).toThrow("SMITHSONIAN_API_KEY is required");
      } finally {
        vi.unstubAllEnvs();
      }
    },
  );

  it("maps development bundles to their TypeScript and CSS sources", async () => {
    const result = spawnSync(
      process.execPath,
      [
        "node_modules/wxt/bin/wxt.mjs",
        "build",
        "--browser",
        "chrome",
        "--mv3",
        "--mode",
        "development",
      ],
      {
        cwd: process.cwd(),
        env: {
          ...process.env,
          SMITHSONIAN_API_KEY: "test-smithsonian-key",
          STELLAR_OUT_DIR: TEST_OUT_DIR,
          UNSPLASH_ACCESS_KEY: "test-sentinel-key",
        },
        encoding: "utf8",
      },
    );
    expect(result.status).toBe(0);

    const chunks = await readdir(`${TEST_OUT_DIR}/chrome/chunks`);
    const mainChunk = chunks.find(
      (file) => file.startsWith("newtab-") && file.endsWith(".js"),
    );
    expect(mainChunk).toBeDefined();

    const bundle = await readFile(
      `${TEST_OUT_DIR}/chrome/chunks/${mainChunk}`,
      "utf8",
    );

    const encodedMap = bundle.match(
      /sourceMappingURL=data:application\/json[^,]*;base64,([^\n]+)/,
    )?.[1];
    expect(encodedMap).toBeDefined();

    const sourceMap = JSON.parse(
      Buffer.from(encodedMap ?? "", "base64").toString("utf8"),
    ) as { sources: string[] };
    expect(sourceMap.sources).toEqual(
      expect.arrayContaining([
        "../../../src/ts/components/empty-state.ts",
        "../../../src/ts/components/stellar-app.ts",
      ]),
    );
  });
});
