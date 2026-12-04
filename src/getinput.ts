import fs from 'node:fs/promises'
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));

interface input {
	rawInput: string;
	lines: [string];
}

export default async function(day: int): input {
	const rawInput = await fs.readFile(join(__dirname, `input${day}.txt`), {encoding: "utf8"});
	const lines = rawInput.split('\n');

	return {rawInput, lines};
}

