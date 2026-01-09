import { Pool } from "pg";
import { ENV } from "../config/env";

const pool = new Pool({
    user: ENV.DB.USER,
    password: ENV.DB.PASSWORD,
    host: ENV.DB.HOST,
    port: ENV.DB.PORT,
    database: ENV.DB.NAME,
});

export default pool;