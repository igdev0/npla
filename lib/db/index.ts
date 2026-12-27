import {drizzle} from "drizzle-orm/postgres";
import env from "@/lib/env";

const db = drizzle(env.PG_DATABASE_URL, {})

export default db;