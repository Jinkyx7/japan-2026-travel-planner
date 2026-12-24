import { mkdir, copyFile } from "node:fs/promises";
const target = new URL("../public/assets/ocr/", import.meta.url);
await mkdir(target, { recursive: true });
for (const code of ["eng", "jpn", "chi_sim", "chi_tra"]) {
  await copyFile(
    new URL(
      `../node_modules/@tesseract.js-data/${code}/4.0.0_best_int/${code}.traineddata.gz`,
      import.meta.url,
    ),
    new URL(`${code}.traineddata.gz`, target),
  );
}

// Tesseract chooses the SIMD core when the browser supports it; older phones
// still get the original non-SIMD core. Only the selected core is requested.
const coreTarget = new URL("core-6.1.2/", target);
await mkdir(coreTarget, { recursive: true });
for (const name of [
  "tesseract-core-lstm.wasm.js",
  "tesseract-core-simd-lstm.wasm.js",
]) {
  await copyFile(
    new URL(`../node_modules/tesseract.js-core/${name}`, import.meta.url),
    new URL(name, coreTarget),
  );
}
