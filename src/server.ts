import app from "./app";
import config from "./config";
import { pool } from "./config/db";
import { initDatabase } from "./config/initDB";

const startServer = async() => {
    try {

        const time = await pool.query("SELECT NOW()")
        console.log("Database Connected Successfully",time.rows[0].now)

        initDatabase();

        app.listen(config.port, () => {
            console.log(`server is running on ${config.port}`)
        })
    } catch (error) {
        console.error("failed to connect server!!", error)
    }
}

startServer()