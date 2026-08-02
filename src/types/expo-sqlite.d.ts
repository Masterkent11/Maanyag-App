declare module 'expo-sqlite' {
  export interface SQLiteDatabase {
    execAsync(source: string): Promise<void>;
    runAsync(source: string, params?: any[]): Promise<any>;
    getAllAsync<T = any>(source: string, params?: any[]): Promise<T[]>;
    getFirstAsync<T = any>(source: string, params?: any[]): Promise<T | null>;
    closeAsync(): Promise<void>;
  }

  export function openDatabaseAsync(name: string): Promise<SQLiteDatabase>;
  export function openDatabaseSync(name: string): SQLiteDatabase;
}
