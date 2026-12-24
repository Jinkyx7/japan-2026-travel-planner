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
