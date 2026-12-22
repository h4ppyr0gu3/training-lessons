// Renders every topic intro into ../<topic folder>/videos/intro.mp4
// Usage: npm run render:all            (all topics)
//        npm run render:all -- Topic06  (only ids containing "Topic06")
import {execFileSync} from 'node:child_process';

const filter = process.argv[2] ?? '';
const topics = [
	['Topic01-ComputerBasics', '01-computer-basics'],
	['Topic02-Programming', '02-programming'],
	['Topic06-Apps', '06-apps'],
	['Topic10-AI', '10-ai'],
	['Topic12-Drones', '12-drones'],
].filter(([id]) => id.includes(filter));

for (const [id, folder] of topics) {
	const out = `../${folder}/videos/${folder}-intro.mp4`;
	console.log(`\n▶ ${id} → ${out}`);
	execFileSync('npx', ['remotion', 'render', 'src/index.ts', id, out, '--codec=h264', '--crf=20'], {
		stdio: 'inherit',
	});
}
