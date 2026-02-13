import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { execSync } from 'child_process';

try {
  const binDir = join(__dirname, '..', 'node_modules', '.bin');
  const prismaWin = join(binDir, 'prisma.cmd');
  const prismaUnix = join(binDir, 'prisma');

  let prismaPath = null;
  if (existsSync(prismaWin)) {
    prismaPath = prismaWin;
  } else if (existsSync(prismaUnix)) {
    prismaPath = prismaUnix;
  }

  if (prismaPath) {
    try {
      execSync(`"${prismaPath}" generate`, { stdio: 'inherit' });
    } catch (e) {}
  }
} catch (err) {}
