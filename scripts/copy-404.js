import { copyFileSync } from 'fs';
import { resolve } from 'path';

const src = resolve('dist/index.html');
const dest = resolve('dist/404.html');

copyFileSync(src, dest);
console.log('404.html created from index.html');
