import {drizzle} from 'drizzle-orm/node-postgres';
import env from "../env";
import {authRelations} from "./schema/auth";
import {userPreferenceRelations} from "./schema/user-preference";

const db = drizzle(env.DATABASE_URL, {
    relations: {
        ...authRelations,
        ...userPreferenceRelations
    }
})

export default db;
