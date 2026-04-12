import { execSync } from 'child_process';
import path from 'path';
import fs from 'fs';

/**
 * DEPLOY TO LIVE SCRIPT
 * This script synchronizes code from Test to Live and runs database migrations.
 */

async function deployToLive() {
  console.log('🚀 Starting Deployment to Live...');

  const testDir = 'C:\\Users\\sukru\\.gemini\\antigravity\\scratch\\istokdef_web_test';
  const liveDir = 'C:\\Users\\sukru\\.gemini\antigravity\\scratch\\istokdef_web';

  if (!fs.existsSync(testDir) || !fs.existsSync(liveDir)) {
    console.error('❌ Error: Directory paths are invalid.');
    process.exit(1);
  }

  try {
    // 1. Synchronize Source Code and Assets using Robocopy
    // /E: Copy subdirectories /XD: exclude /XF: exclude files
    console.log('📦 Syncing files (src, public, prisma, config)...');
    
    // Commands to run robocopy for specific parts to ensure we don't mess up DBs or large generated files
    const syncCmd = `robocopy "${testDir}" "${liveDir}" /E /XD node_modules .next .git /XF dev-test.db dev.db dev.db-journal extracted_data.json .env .env.local /NJH /NJS /NDL /NC /NS`;
    
    try {
        execSync(syncCmd, { stdio: 'inherit' });
    } catch (e: any) {
        // Robocopy returns non-zero codes for success (1-7), so we check carefully
        if (e.status > 7) throw e;
    }

    // 2. Sync package.json and package-lock.json
    console.log('📋 Updating dependencies (package.json)...');
    fs.copyFileSync(path.join(testDir, 'package.json'), path.join(liveDir, 'package.json'));
    // We update .env values separately if needed, but usually .env stays local to environment

    // 3. Database Migration Sync in Live
    console.log('⚙️ Running Prisma Database Push on Live...');
    execSync('npx prisma db push --accept-data-loss', { 
        cwd: liveDir, 
        stdio: 'inherit',
        env: { ...process.env, PRISMA_SKIP_POSTINSTALL_GENERATE: 'true' }
    });

    console.log('✅ Deployment Successfully Completed!');
  } catch (error) {
    console.error('❌ Deployment Failed:', error);
    process.exit(1);
  }
}

deployToLive();
