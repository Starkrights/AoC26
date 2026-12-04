import fs from 'node:fs/promises'
import getInput from './getInput.ts'

const day = process.argv[2];

const dayModule = (await import(`./day${day}.ts`)).default;
await dayModule(await getInput(day));
