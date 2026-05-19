/**
 * Placeholder database utility.
 * Extend with pg (PostgreSQL) or mysql2 (MySQL) when credentials are available.
 *
 * PostgreSQL example:
 *   import { Client } from 'pg';
 *   this.client = new Client({ connectionString: process.env.DATABASE_URL });
 *
 * MySQL example:
 *   import mysql from 'mysql2/promise';
 *   this.connection = await mysql.createConnection({ host, user, password, database });
 */
export class DbUtil {
  private connected = false;

  async connect(): Promise<void> {
    // await this.client.connect();
    this.connected = true;
  }

  async executeQuery<T = unknown>(query: string, params: unknown[] = []): Promise<T[]> {
    if (!this.connected) {
      throw new Error('Database not connected. Call connect() first.');
    }
    // const result = await this.client.query(query, params);
    // return result.rows as T[];
    void query;
    void params;
    return [];
  }

  async closeConnection(): Promise<void> {
    // await this.client.end();
    this.connected = false;
  }
}
