import { spawn } from 'node:child_process'

const isWindows = process.platform === 'win32'
const npmBin = isWindows ? 'npm.cmd' : 'npm'
const extraArgs = process.argv.slice(2)

const apiProc = spawn(process.execPath, ['server/index.js'], {
  stdio: 'inherit',
  env: process.env,
})

const viteArgs = ['run', 'dev', ...(extraArgs.length ? ['--', ...extraArgs] : [])]
const viteProc = spawn(npmBin, viteArgs, {
  stdio: 'inherit',
  env: process.env,
})

let shuttingDown = false

function shutdown(code = 0) {
  if (shuttingDown) return
  shuttingDown = true
  apiProc.kill('SIGTERM')
  viteProc.kill('SIGTERM')
  process.exit(code)
}

process.on('SIGINT', () => shutdown(0))
process.on('SIGTERM', () => shutdown(0))

apiProc.on('exit', (code) => {
  if (!shuttingDown) shutdown(code ?? 1)
})

viteProc.on('exit', (code) => {
  if (!shuttingDown) shutdown(code ?? 0)
})
