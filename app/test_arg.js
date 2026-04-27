const EXPECTED = [
  "hello from Pinokio [[ ]]",
  "spaces, tabs, and multiple words",
  "quotes \"double\" and 'single'",
  "backticks `code` and dollar $HOME",
  "cmd chars %PATH% !BANG! ^caret^ & | < > ( )",
  "done"
].join("\n")

const mode = process.argv[2] || "unknown"
const raw = process.argv[3] || ""
const actual = raw.startsWith("--payload=") ? raw.slice("--payload=".length) : raw
const extra = process.argv.slice(4)
const ok = actual === EXPECTED && extra.length === 0

function lineCount(value) {
  if (!value) return 0
  return value.replace(/\r\n/g, "\n").replace(/\r/g, "\n").split("\n").length
}

console.log(`[${mode}] ${ok ? "PASS" : "FAIL"}`)
console.log(`received bytes: ${Buffer.byteLength(actual)} / expected bytes: ${Buffer.byteLength(EXPECTED)}`)
console.log(`received lines: ${lineCount(actual)} / expected lines: ${lineCount(EXPECTED)}`)

if (!ok) {
  console.log("expected JSON:")
  console.log(JSON.stringify(EXPECTED))
  console.log("received JSON:")
  console.log(JSON.stringify(actual))
  if (extra.length > 0) {
    console.log("extra argv:")
    console.log(JSON.stringify(extra))
  }
  process.exit(1)
}
