// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from 'fs';

const line =
  "I've held your crooked star since December 1st, the cat's been climbing me all month, and at 6 a.m. you still haven't refilled my water — merry Christmas to everyone with legs.";

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line + '\n');
