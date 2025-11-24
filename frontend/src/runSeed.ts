/**
 * Script executável para popular banco de dados
 * Execute: npm run seed
 */

import db from './database/dbService';
import { fullSeed } from './database/seedUsers';

// Inicializar e executar seed
async function run() {
  try {
    console.log('🔧 Inicializando banco de dados...\n');
    await db.initialize();
    
    await fullSeed();
    
    console.log('\n✨ Processo concluído com sucesso!');
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Erro ao executar seed:', error);
    process.exit(1);
  }
}

run();
