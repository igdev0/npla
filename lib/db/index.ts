import {drizzle, NeonHttpClient} from 'drizzle-orm/postgres/neon-http';

const client = new NeonHttpClient(process.env.DATABASE_URL!);
const db = drizzle({client})

export default db;