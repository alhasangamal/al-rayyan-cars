import { Pool, type QueryResultRow } from 'pg';

const globalForPg = global as unknown as { pgPool: Pool };

export const db =
  globalForPg.pgPool ||
  new Pool({
    connectionString: process.env.DATABASE_URL,
  });

if (process.env.NODE_ENV !== 'production') globalForPg.pgPool = db;

// Handle unexpected errors on idle clients to prevent crashes
db.on('error', (err) => {
  console.warn('Unexpected database pool error:', err.message);
});

// Helper to run query safely
export async function query<T extends QueryResultRow = QueryResultRow>(text: string, params?: unknown[]): Promise<T[]> {
  try {
    const res = await db.query(text, params);
    return res.rows;
  } catch (error: unknown) {
    const dbError = error as NodeJS.ErrnoException & { code?: string };
    // Check for standard connection/auth errors to print clean warnings
    if (
      dbError.code === '28P01' ||
      dbError.code === 'ECONNREFUSED' ||
      dbError.code === 'ECONNRESET' ||
      dbError.code === 'ENOTFOUND' ||
      dbError.code === 'ETIMEDOUT'
    ) {
      console.warn(
        `[Database Warning] Connection failed (${dbError.message}). ` +
        `The application will automatically use offline fallback seed data. ` +
        `To resolve this, please configure the correct DATABASE_URL in your .env.local file.`
      );
    } else {
      console.error('Database query error:', dbError.message || error);
    }
    throw error;
  }
}
