// Import a master from outside public/ without adding it to every deployment.
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve, sep } from 'node:path';

const [source, destination, option] = process.argv.slice(2);
if (!source || !destination?.endsWith('.webp') ||
    !resolve(destination).startsWith(resolve('public/images') + sep) ||
    resolve(source).startsWith(resolve('public') + sep) ||
    (option && option !== '--lossless')) {
  throw Error('Usage: npm run image:hero -- ../master.png public/images/writing/slug.webp [--lossless]');
}
const master = sharp(source).rotate();
const { pages } = await master.metadata();
if (pages > 1) throw Error('Use a static master image.');
const options = option ? { lossless: true } : { quality: 100 };
const { data, info } = await master.webp(options).toBuffer({ resolveWithObject: true });
await mkdir(dirname(destination), { recursive: true });
await writeFile(destination, data, { flag: 'wx' });
console.log(destination, info.width, info.height, info.size, 'bytes');
