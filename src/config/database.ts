import { Pool } from 'pg'
import 'dotenv/config';

export const pool = new Pool({
    connectionString:process.env.DATABASE_URL,
});


export async function connectDatabase():Promise<void> {
    try {
        const result = await pool.query("SELECT NOW ()");
        console.log('POSTGRESQL connected successfull');
        console.log('Database time:',result.rows[0].now)
    } catch (error) {
        console.error('Postgresql connection failed',error);
        throw error;
    }
};

