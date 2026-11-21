// Runs before `npm run dev/build/preview`. Gives a clear message instead of a crash on old Node versions.
const major = Number(process.versions.node.split('.')[0])
if (major < 22) {
  console.error(`\n  ✖ This project needs Node.js 22 or newer. You are using Node ${process.versions.node}.\n` +
    `    Fix: run  "nvm use"  in this folder (or install Node 22 LTS from https://nodejs.org), then try again.\n`)
  process.exit(1)
}
