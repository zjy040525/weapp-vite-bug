import path from 'node:path'
import { icebreaker } from '@icebreakers/eslint-config'

export default icebreaker({
  miniProgram: true,
  vue: true,
  pnpm: true,
  betterTailwindcss: {
    entryPoint: path.resolve(import.meta.dirname, 'src/app.css'),
    rules: 'recommended',
  },
})
