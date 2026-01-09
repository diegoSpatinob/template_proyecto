import dotenv from "dotenv";
dotenv.config();

import app from "./app";
import { ENV } from "./infrastructure/config/env";

app.listen(ENV.PORT, () => {
    console.log(`Servidor iniciado en puerto ${ENV.PORT}`);
});
