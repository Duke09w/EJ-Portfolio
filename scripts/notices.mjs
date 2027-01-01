import fs from "node:fs";
const packages = JSON.parse(fs.readFileSync("package-lock.json")).packages;
let output =
  "EJ Portfolio | Runtime dependency inventory and available notices\nIncludes optional platform packages. Refer to each package for complete terms.\n";
for (const [dir, p] of Object.entries(packages)) {
  if (!dir || p.dev) continue;
  const name = dir.split("node_modules/").pop();
  output +=
    "\n" + name + " " + p.version + " — " + (p.license || "see notice") + "\n";
  if (!fs.existsSync(dir)) continue;
  const files = fs
    .readdirSync(dir)
    .filter(
      (f) =>
        /^(license|licence|copyright|notice)([.-].*)?$/i.test(f) &&
        fs.statSync(dir + "/" + f).isFile() &&
        !/\.js$/.test(f),
    );
  if (!files.length) console.log("Review separate terms:", name);
  for (const file of files)
    output += fs.readFileSync(dir + "/" + file, "utf8").trim() + "\n";
}
fs.writeFileSync("public/notices.txt", output);
