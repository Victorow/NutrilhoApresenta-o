/**
 * Serviço de banco de dados SQLite para o frontend
 * Gerencia conexão e operações com o banco de dados local
 */

import initSqlJs, { Database, SqlJsStatic } from 'sql.js';

class DatabaseService {
  private static instance: DatabaseService;
  private db: Database | null = null;
  private SQL: SqlJsStatic | null = null;
  private initialized: boolean = false;
  private readonly DB_NAME = 'nutrilho_local.db';

  private constructor() {}

  public static getInstance(): DatabaseService {
    if (!DatabaseService.instance) {
      DatabaseService.instance = new DatabaseService();
    }
    return DatabaseService.instance;
  }

  /**
   * Inicializa o banco de dados carregando arquivo .db pré-populado do servidor
   */
  public async initialize(): Promise<void> {
    if (this.initialized) {
      return;
    }

    try {
      console.log('🔄 Inicializando banco de dados SQLite...');

      // Inicializa sql.js
      this.SQL = await initSqlJs({
        locateFile: (file: string) => `https://sql.js.org/dist/${file}`
      });

      // Carregar o banco de dados do servidor
      try {
        console.log('📥 Carregando banco de dados do servidor...');
        const response = await fetch('/nutrilho.db');
        
        if (response.ok) {
          const arrayBuffer = await response.arrayBuffer();
          const bytes = new Uint8Array(arrayBuffer);
          this.db = new this.SQL.Database(bytes);
          console.log('✅ Banco de dados carregado do servidor');
          
          // Executar migrations para adicionar colunas faltantes
          this.runMigrations();
        } else {
          throw new Error('Banco não encontrado no servidor');
        }
      } catch (error) {
        console.log('⚠️ Banco não encontrado, criando novo...');
        // Se não encontrar o arquivo, cria um novo
        this.db = new this.SQL.Database();
        
        // Executa o schema para criar as tabelas
        await this.createTables();
        console.log('✅ Novo banco de dados criado');
      }
      
      this.initialized = true;
      console.log('✅ Banco de dados inicializado com sucesso');
    } catch (error) {
      console.error('❌ Erro ao inicializar banco de dados:', error);
      throw error;
    }
  }

  /**
   * Cria todas as tabelas do schema
   */
  private async createTables(): Promise<void> {
    if (!this.db) throw new Error('Database not initialized');

    const schema = await this.getSchema();
    
    try {
      // Executa o schema completo
      this.db.run(schema);
      console.log('✅ Tabelas criadas com sucesso');
      
      // Executar migrations para adicionar colunas que podem estar faltando
      this.runMigrations();
    } catch (error) {
      console.error('❌ Erro ao criar tabelas:', error);
      throw error;
    }
  }

  /**
   * Executa migrations para adicionar colunas faltantes
   */
  private runMigrations(): void {
    if (!this.db) return;

    try {
      // Verificar se a tabela meal_plans existe
      const tableExists = this.queryOne<{ name: string }>(
        "SELECT name FROM sqlite_master WHERE type='table' AND name='meal_plans'"
      );

      if (!tableExists) {
        console.log('⚠️ Tabela meal_plans não existe, pulando migrations');
        return;
      }

      // Verificar e adicionar colunas faltantes na tabela meal_plans
      const mealPlansColumns = this.query<any>(
        "PRAGMA table_info(meal_plans)"
      );
      const columnNames = mealPlansColumns.map((col: any) => col.name.toLowerCase());

      if (!columnNames.includes('target_calories')) {
        console.log('📝 Adicionando coluna target_calories à tabela meal_plans...');
        this.db.run('ALTER TABLE meal_plans ADD COLUMN target_calories INTEGER');
      }
      if (!columnNames.includes('target_protein')) {
        console.log('📝 Adicionando coluna target_protein à tabela meal_plans...');
        this.db.run('ALTER TABLE meal_plans ADD COLUMN target_protein REAL');
      }
      if (!columnNames.includes('target_carbs')) {
        console.log('📝 Adicionando coluna target_carbs à tabela meal_plans...');
        this.db.run('ALTER TABLE meal_plans ADD COLUMN target_carbs REAL');
      }
      if (!columnNames.includes('target_fats')) {
        console.log('📝 Adicionando coluna target_fats à tabela meal_plans...');
        this.db.run('ALTER TABLE meal_plans ADD COLUMN target_fats REAL');
      }
      if (!columnNames.includes('nutritionist_id')) {
        console.log('📝 Adicionando coluna nutritionist_id à tabela meal_plans...');
        this.db.run('ALTER TABLE meal_plans ADD COLUMN nutritionist_id TEXT');
      }

      // Verificar e adicionar colunas faltantes na tabela meals
      const mealsTableExists = this.queryOne<{ name: string }>(
        "SELECT name FROM sqlite_master WHERE type='table' AND name='meals'"
      );

      if (mealsTableExists) {
        const mealsColumns = this.query<any>(
          "PRAGMA table_info(meals)"
        );
        const mealsColumnNames = mealsColumns.map((col: any) => col.name.toLowerCase());

        if (!mealsColumnNames.includes('order_index')) {
          console.log('📝 Adicionando coluna order_index à tabela meals...');
          this.db.run('ALTER TABLE meals ADD COLUMN order_index INTEGER DEFAULT 0');
        }
        
        // Verificar se meal_type existe e se é NOT NULL
        const mealTypeColumn = mealsColumns.find((col: any) => col.name.toLowerCase() === 'meal_type');
        if (mealTypeColumn && mealTypeColumn.notnull === 1) {
          // Se a coluna existe e é NOT NULL, precisamos atualizar todos os registros existentes
          // com um valor padrão para que novos inserts funcionem
          console.log('📝 Coluna meal_type é NOT NULL, atualizando registros existentes com valor padrão...');
          try {
            // Atualizar todos os registros que têm meal_type NULL com um valor padrão
            this.db.run("UPDATE meals SET meal_type = 'MEAL' WHERE meal_type IS NULL OR meal_type = ''");
          } catch (e) {
            console.warn('⚠️ Não foi possível atualizar meal_type:', e);
          }
        } else if (mealTypeColumn && mealTypeColumn.notnull === 0) {
          // Se existe mas não é NOT NULL, está OK
          console.log('ℹ️ Coluna meal_type existe e é opcional');
        }
      }
      
      console.log('✅ Migrations concluídas');
    } catch (error) {
      console.warn('⚠️ Aviso ao executar migrations:', error);
      // Não lançar erro para não bloquear a inicialização
    }
  }

  /**
   * Retorna o schema SQL
   */
  private async getSchema(): Promise<string> {
    // Como o schema.sql não pode ser importado diretamente,
    // vamos incluir o SQL inline aqui
    return `
      -- Tabela de usuários
      CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL,
        role TEXT NOT NULL CHECK (role IN ('PATIENT', 'NUTRITIONIST', 'ADMIN')),
        status TEXT NOT NULL DEFAULT 'PENDING',
        avatar TEXT,
        phone TEXT,
        email_verified INTEGER DEFAULT 0,
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at TEXT DEFAULT (datetime('now'))
      );

      CREATE TABLE IF NOT EXISTS nutritionists (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL UNIQUE,
        crn TEXT NOT NULL UNIQUE,
        specialty TEXT,
        bio TEXT,
        years_experience INTEGER,
        education TEXT,
        consultation_price REAL,
        accepts_new_patients INTEGER DEFAULT 1,
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at TEXT DEFAULT (datetime('now')),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      );

      CREATE TABLE IF NOT EXISTS patients (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL UNIQUE,
        nutritionist_id TEXT,
        age INTEGER,
        gender TEXT,
        date_of_birth TEXT,
        current_weight REAL,
        target_weight REAL,
        height REAL,
        goal TEXT,
        observations TEXT,
        medical_conditions TEXT,
        allergies TEXT,
        activity_level TEXT,
        last_consultation TEXT,
        next_consultation TEXT,
        progress_percentage INTEGER DEFAULT 0,
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at TEXT DEFAULT (datetime('now')),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY (nutritionist_id) REFERENCES nutritionists(id) ON DELETE SET NULL
      );

      CREATE TABLE IF NOT EXISTS foods (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        category TEXT,
        calories REAL,
        protein REAL,
        carbs REAL,
        fats REAL,
        fiber REAL,
        sodium REAL,
        serving_size REAL,
        unit TEXT,
        vitamins TEXT,
        minerals TEXT,
        description TEXT,
        is_local INTEGER DEFAULT 0,
        created_by TEXT,
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
      );

      CREATE TABLE IF NOT EXISTS recipes (
        id TEXT PRIMARY KEY,
        nutritionist_id TEXT,
        title TEXT NOT NULL,
        description TEXT,
        prep_time INTEGER,
        servings INTEGER,
        difficulty TEXT,
        category TEXT,
        ingredients TEXT NOT NULL,
        instructions TEXT NOT NULL,
        calories REAL,
        protein REAL,
        carbs REAL,
        fats REAL,
        image_url TEXT,
        likes INTEGER DEFAULT 0,
        is_local INTEGER DEFAULT 0,
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at TEXT DEFAULT (datetime('now')),
        FOREIGN KEY (nutritionist_id) REFERENCES nutritionists(id) ON DELETE SET NULL
      );

      CREATE TABLE IF NOT EXISTS meal_plans (
        id TEXT PRIMARY KEY,
        patient_id TEXT NOT NULL,
        nutritionist_id TEXT,
        name TEXT NOT NULL,
        description TEXT,
        start_date TEXT,
        end_date TEXT,
        target_calories INTEGER,
        target_protein REAL,
        target_carbs REAL,
        target_fats REAL,
        status TEXT DEFAULT 'ACTIVE',
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE,
        FOREIGN KEY (nutritionist_id) REFERENCES nutritionists(id) ON DELETE SET NULL
      );

      CREATE TABLE IF NOT EXISTS meals (
        id TEXT PRIMARY KEY,
        meal_plan_id TEXT NOT NULL,
        name TEXT NOT NULL,
        time TEXT,
        description TEXT,
        order_index INTEGER DEFAULT 0,
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        FOREIGN KEY (meal_plan_id) REFERENCES meal_plans(id) ON DELETE CASCADE
      );

      CREATE TABLE IF NOT EXISTS meal_foods (
        id TEXT PRIMARY KEY,
        meal_id TEXT NOT NULL,
        food_id TEXT NOT NULL,
        quantity REAL NOT NULL,
        unit TEXT,
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        FOREIGN KEY (meal_id) REFERENCES meals(id) ON DELETE CASCADE,
        FOREIGN KEY (food_id) REFERENCES foods(id) ON DELETE CASCADE
      );

      CREATE TABLE IF NOT EXISTS progress_records (
        id TEXT PRIMARY KEY,
        patient_id TEXT NOT NULL,
        date TEXT NOT NULL,
        weight REAL,
        height REAL,
        waist REAL,
        hip REAL,
        arm REAL,
        leg REAL,
        chest REAL,
        body_fat REAL,
        muscle_mass REAL,
        notes TEXT,
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE
      );

      CREATE TABLE IF NOT EXISTS consultations (
        id TEXT PRIMARY KEY,
        patient_id TEXT NOT NULL,
        nutritionist_id TEXT,
        date TEXT NOT NULL,
        type TEXT,
        status TEXT DEFAULT 'SCHEDULED',
        notes TEXT,
        next_consultation TEXT,
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE,
        FOREIGN KEY (nutritionist_id) REFERENCES nutritionists(id) ON DELETE SET NULL
      );

      CREATE TABLE IF NOT EXISTS exams (
        id TEXT PRIMARY KEY,
        patient_id TEXT NOT NULL,
        name TEXT NOT NULL,
        type TEXT,
        date TEXT NOT NULL,
        file_url TEXT,
        results TEXT,
        observations TEXT,
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE
      );

      CREATE TABLE IF NOT EXISTS messages (
        id TEXT PRIMARY KEY,
        sender_id TEXT NOT NULL,
        receiver_id TEXT NOT NULL,
        content TEXT NOT NULL,
        read INTEGER DEFAULT 0,
        timestamp TEXT NOT NULL DEFAULT (datetime('now')),
        FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY (receiver_id) REFERENCES users(id) ON DELETE CASCADE
      );

      CREATE TABLE IF NOT EXISTS notifications (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        title TEXT NOT NULL,
        message TEXT NOT NULL,
        type TEXT,
        read INTEGER DEFAULT 0,
        action_url TEXT,
        timestamp TEXT NOT NULL DEFAULT (datetime('now')),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      );

      CREATE TABLE IF NOT EXISTS videos (
        id TEXT PRIMARY KEY,
        nutritionist_id TEXT,
        title TEXT NOT NULL,
        url TEXT NOT NULL,
        duration TEXT,
        category TEXT,
        instructor TEXT,
        description TEXT,
        views INTEGER DEFAULT 0,
        likes INTEGER DEFAULT 0,
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at TEXT DEFAULT (datetime('now')),
        FOREIGN KEY (nutritionist_id) REFERENCES nutritionists(id) ON DELETE SET NULL
      );

      CREATE TABLE IF NOT EXISTS water_intake (
        id TEXT PRIMARY KEY,
        patient_id TEXT NOT NULL,
        date TEXT NOT NULL,
        amount_ml INTEGER NOT NULL,
        timestamp TEXT NOT NULL DEFAULT (datetime('now')),
        FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE
      );

      CREATE TABLE IF NOT EXISTS sleep_records (
        id TEXT PRIMARY KEY,
        patient_id TEXT NOT NULL,
        date TEXT NOT NULL,
        hours REAL NOT NULL,
        quality TEXT,
        notes TEXT,
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE
      );

      CREATE TABLE IF NOT EXISTS recipe_favorites (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        recipe_id TEXT NOT NULL,
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE,
        UNIQUE(user_id, recipe_id)
      );

      -- Índices
      CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
      CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
      CREATE INDEX IF NOT EXISTS idx_patients_user_id ON patients(user_id);
      CREATE INDEX IF NOT EXISTS idx_patients_nutritionist_id ON patients(nutritionist_id);
      CREATE INDEX IF NOT EXISTS idx_foods_category ON foods(category);
      CREATE INDEX IF NOT EXISTS idx_meal_plans_patient_id ON meal_plans(patient_id);
      CREATE INDEX IF NOT EXISTS idx_progress_records_patient_id ON progress_records(patient_id);
    `;
  }

  /**
   * Executa uma query SQL
   */
  public exec(sql: string, params?: any[]): any[] {
    if (!this.db) throw new Error('Database not initialized');

    try {
      const result = this.db.exec(sql, params);
      return result;
    } catch (error) {
      console.error('❌ Erro ao executar query:', error, '\nSQL:', sql);
      throw error;
    }
  }

  /**
   * Executa uma query e retorna os resultados como objetos
   */
  public query<T = any>(sql: string, params?: any[]): T[] {
    const results = this.exec(sql, params);
    
    if (results.length === 0) return [];

    const { columns, values } = results[0];
    
    return values.map((row: any) => {
      const obj: any = {};
      columns.forEach((col: string, index: number) => {
        obj[col] = row[index];
      });
      return obj as T;
    });
  }

  /**
   * Executa uma query e retorna apenas o primeiro resultado
   */
  public queryOne<T = any>(sql: string, params?: any[]): T | null {
    const results = this.query<T>(sql, params);
    return results.length > 0 ? results[0] : null;
  }



  /**
   * Insere um registro e retorna o ID gerado
   */
  public insert(table: string, data: Record<string, any>): string {
    if (!this.db) throw new Error('Database not initialized');

    const id = this.generateId();
    const columns = ['id', ...Object.keys(data)];
    const values = [id, ...Object.values(data)];
    const placeholders = columns.map(() => '?').join(', ');

    const sql = `INSERT INTO ${table} (${columns.join(', ')}) VALUES (${placeholders})`;
    
    this.exec(sql, values);
    return id;
  }

  /**
   * Atualiza um registro
   */
  public update(table: string, id: string, data: Record<string, any>): boolean {
    if (!this.db) throw new Error('Database not initialized');

    const sets = Object.keys(data).map(key => `${key} = ?`).join(', ');
    const values = [...Object.values(data), id];

    const sql = `UPDATE ${table} SET ${sets} WHERE id = ?`;
    
    this.exec(sql, values);
    return true;
  }

  /**
   * Deleta um registro
   */
  public delete(table: string, id: string): boolean {
    if (!this.db) throw new Error('Database not initialized');

    const sql = `DELETE FROM ${table} WHERE id = ?`;
    this.exec(sql, [id]);
    return true;
  }

  /**
   * Gera um ID único
   */
  private generateId(): string {
    return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Exporta o banco de dados como arquivo
   */
  public exportDatabase(): Uint8Array {
    if (!this.db) throw new Error('Database not initialized');
    return this.db.export();
  }

  /**
   * Importa um banco de dados
   */
  public importDatabase(data: Uint8Array): void {
    if (!this.SQL) throw new Error('SQL.js not initialized');
    
    this.db = new this.SQL.Database(data);
    console.log('✅ Banco de dados importado com sucesso');
  }

  /**
   * Limpa todo o banco de dados
   */
  public clearDatabase(): void {
    localStorage.removeItem(this.DB_NAME);
    if (this.SQL) {
      this.db = new this.SQL.Database();
      this.createTables();
      console.log('✅ Banco de dados limpo');
    }
  }

  /**
   * Salva o banco de dados (compatibilidade - o banco é salvo automaticamente)
   */
  public saveDatabase(): void {
    // O banco é salvo automaticamente no localStorage via exportDatabase
    // Este método existe apenas para compatibilidade com código existente
    if (this.db) {
      try {
        const data = this.db.export();
        localStorage.setItem(this.DB_NAME, JSON.stringify(Array.from(data)));
      } catch (error) {
        console.warn('Erro ao salvar banco de dados:', error);
      }
    }
  }

  /**
   * Retorna estatísticas do banco
   */
  public getStats(): Record<string, number> {
    const tables = [
      'users', 'nutritionists', 'patients', 'foods', 'recipes',
      'meal_plans', 'meals', 'progress_records', 'consultations',
      'exams', 'messages', 'notifications', 'videos'
    ];

    const stats: Record<string, number> = {};

    tables.forEach(table => {
      try {
        const result = this.query<{ count: number }>(
          `SELECT COUNT(*) as count FROM ${table}`
        );
        stats[table] = result[0]?.count || 0;
      } catch (error) {
        stats[table] = 0;
      }
    });

    return stats;
  }
}

// Exporta uma instância singleton
export const db = DatabaseService.getInstance();
export default db;
