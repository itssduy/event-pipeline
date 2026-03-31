import { Pool } from 'pg'

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

async function waitForDb(retries = 10, delay = 3000) {
  for (let i = 1; i <= retries; i++) {
    try {
      await pool.query('SELECT 1');
      console.log('database is ready');
      return;
    } catch (e) {
      console.log(`waiting for database... ${i}/${retries}`);
      if (i === retries) throw e;
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
}

async function seed() {
  try {
    console.log("seeding database");

    await waitForDb();

    await pool.query(`
      CREATE TABLE IF NOT EXISTS events (
        id UUID PRIMARY KEY,
        event_type TEXT NOT NULL,
        payload JSONB NOT NULL,
        source VARCHAR(100) NOT NULL,
        status VARCHAR(100) NOT NULL
      );
    `);

    console.log("seeding success");
  } catch (e) {
    console.log("seeding error");
    console.log(e);
  } finally {
    await pool.end();
  }
}

seed();
