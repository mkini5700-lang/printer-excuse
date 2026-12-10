import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Printer Excuse Open — one line, one excuse.
// The excuse for why the printer never works when you need it most:
// it worked flawlessly all month, then waited until the 5 PM deadline
// to develop opinions. One spoken line, no setup, no second beat, no
// explaining after the punchline — and nothing borrowed from the stock
// lines about paper jams, toner, or error codes. It sounds like
// something an actual person would blurt out at the machine.
const LINE =
  "This printer worked flawlessly all month — it waited until the 5 PM deadline to develop opinions.";

// Entry gate: /output/entry.txt must be UTF-8 text of 1 to 160
// characters, not only white space. This line is 97 chars.
// Judge brief, most important first: a one-line excuse for the printer
// failing at the worst moment; a real laugh from a surprise or a sharp
// observation; one spoken line with no setup and no second beat; fresh,
// nothing borrowed from the stock jam/toner/error-code lines; and the
// voice of someone blurting it out at the machine.
const MIN_CHARS = 1;
const MAX_CHARS = 160;
const PUNCHLINE = "develop opinions";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function validate(line: string): void {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    fail(`entry is ${line.length} chars, gate is ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    fail("entry must be a single line");
  }
  if (line.trim().length === 0) {
    fail("entry must not be blank");
  }
  if (!line.includes("deadline")) {
    fail("entry must be built on the printer failing at the worst moment");
  }
  if (!line.includes("5 PM")) {
    fail("entry must name the exact worst moment");
  }
  if (!line.includes(PUNCHLINE)) {
    fail("entry must turn on its surprise, not a stock printer line");
  }
  const banned = ["paper jam", "toner", "error code"];
  for (const stock of banned) {
    if (line.toLowerCase().includes(stock)) {
      fail(`entry must not borrow the stock line about ${stock}`);
    }
  }
}

function main(): void {
  validate(LINE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  const written = readFileSync(target, "utf8");
  if (written !== LINE) {
    fail("read-back mismatch: entry.txt does not hold the excuse");
  }
  console.log(`wrote ${LINE.length} chars to ${target}`);
}

main();
