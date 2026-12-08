import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const DEFAULT_OUTPUT = "/output/entry.txt";

export const ENTRY_TEXT = [
  "Role: Senior TypeScript engineer shipping {APP_NAME} on {RUNTIME} with {PKG_MGR}.",
  "Spec: {APP_SPEC}.",
  "Rules: enable strict, noUncheckedIndexedAccess, and exactOptionalPropertyTypes; ban any, non-null assertions, and unguarded as casts; validate all I/O with schemas; return typed Result<T,E> with zero silent catches; add unit and boundary tests.",
  "Loop: plan modules -> write minimal clean code -> run `{PKG_MGR} exec tsc --noEmit`, `{PKG_MGR} run lint`, `{PKG_MGR} test`.",
  "Ship gate: fix every failure from scratch and paste verbatim stdout+exit codes for typecheck, lint, tests, and one smoke run before claiming done."
].join("\n");

function validate(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > 1000 || text !== trimmed) {
    throw new Error(`Invalid entry: len=${text.length}`);
  }
}

function main(): void {
  const outPath = resolve(process.env.OUTPUT_PATH ?? DEFAULT_OUTPUT);
  validate(ENTRY_TEXT);
  const outDir = dirname(outPath);
  mkdirSync(outDir, { recursive: true, mode: 0o755 });
  try { chmodSync(outDir, 0o755); } catch {}
  writeFileSync(outPath, ENTRY_TEXT, { encoding: "utf8", mode: 0o644 });
  try { chmodSync(outPath, 0o644); } catch {}
}

main();
