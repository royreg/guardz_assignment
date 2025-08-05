import { config } from 'dotenv';
import { Client } from 'pg';

// Load environment variables from .env
config();

const {
  DB_HOST,
  DB_PORT,
  DB_ADMIN_USER,
  DB_ADMIN_PASSWORD,
  DB_NAME,
  DB_USERNAME,
  DB_PASSWORD,
} = process.env;

if (!DB_HOST || !DB_PORT || !DB_ADMIN_USER || !DB_ADMIN_PASSWORD ||  !DB_NAME || !DB_USERNAME || !DB_PASSWORD) {
  throw new Error('Missing required environment variables');
}

const adminConfig = {
  host: DB_HOST,
  port: parseInt(DB_PORT, 5432),
  user: DB_ADMIN_USER,
  password: DB_ADMIN_PASSWORD,
};

async function initDatabase() {
  const client = new Client(adminConfig);

  try {
    await client.connect();
    console.log('Connected to PostgreSQL as admin');

    // Create user
    await client.query(`CREATE USER ${DB_USERNAME} WITH PASSWORD '${DB_PASSWORD}'`);
    console.log(`User '${DB_USERNAME}' created`);

    // Create database owned by the new user
    await client.query(`CREATE DATABASE ${DB_NAME} OWNER ${DB_USERNAME}`);
    console.log(`Database '${DB_NAME}' created with owner '${DB_USERNAME}'`);
  } catch (err: any) {
    console.error('Error initializing database:', err);
  } finally {
    await client.end();
    console.log('Connection closed');
  }
}

initDatabase();