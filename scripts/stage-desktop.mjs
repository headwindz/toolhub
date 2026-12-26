import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'

const { version, main, devDependencies } = JSON.parse(
  readFileSync('package.json', 'utf8')
)
const stage = 'build/desktop-stage'
rmSync(stage, { recursive: true, force: true })
mkdirSync(stage, { recursive: true })
writeFileSync(
  stage + '/package.json',
  JSON.stringify({
    name: 'toolhub',
    version,
    main,
    devDependencies: { electron: devDependencies.electron },
    description: 'Toolhub desktop utilities',
    author: 'headwindz',
  })
)
cpSync('build/electron', stage + '/build/electron', { recursive: true })
cpSync('out', stage + '/out', {
  recursive: true,
  filter: (path) => path !== 'out/sw.js',
})
// Stop electron-builder from collecting the parent website's node_modules.
writeFileSync(stage + '/pnpm-workspace.yaml', 'packages: []\n')
