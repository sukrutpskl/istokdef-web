'use server';

import { execSync } from 'child_process';
import { auth } from '@/auth';
import { ROLES } from '@/lib/constants';

export async function deployToLiveAction() {
  const session = await auth();
  
  if (session?.user?.role !== ROLES.SUPER_ADMIN) {
    throw new Error('Yetkisiz erişim. Sadece Süper Admin yayınlama yapabilir.');
  }

  if (process.env.NEXT_PUBLIC_ENVIRONMENT !== 'test') {
    throw new Error('Yayınlama işlemi sadece test ortamından başlatılabilir.');
  }

  try {
    console.log('--- Yayınlama Başlatıldı ---');
    // Run the deployment script
    // Note: We use the full path to ensure it's found
    const scriptPath = 'c:\\Users\\sukru\\.gemini\\antigravity\\scratch\\istokdef_web_test\\src\\scripts\\deploy-live.ts';
    
    // Using npx tsx to execute the typescript script
    const output = execSync(`npx tsx ${scriptPath}`, {
        encoding: 'utf-8',
        env: { ...process.env, NODE_ENV: 'production' }
    });

    console.log('Deployment Output:', output);
    return { success: true, message: 'Başarıyla canlıya aktarıldı!' };
  } catch (error: any) {
    console.error('Deployment Error:', error);
    return { 
        success: false, 
        message: 'Aktarım sırasında hata oluştu.', 
        error: error.message 
    };
  }
}
