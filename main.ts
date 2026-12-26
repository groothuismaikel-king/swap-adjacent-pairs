import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
for (const name of readdirSync('/input')) writeFileSync('/output/' + name.replace(/in$/, 'out'), readFileSync('/input/' + name, 'utf8').replace(/([^\n])([^\n])/ug, '$2$1'));
