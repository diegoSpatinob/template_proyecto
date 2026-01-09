export const ENV = {
    PORT: Number(process.env.PORT) || 5000,

    DB: {
        USER: process.env.DB_USER!,
        PASSWORD: process.env.DB_PASSWORD!,
        HOST: process.env.DB_HOST!,
        PORT: Number(process.env.DB_PORT) || 5434,
        NAME: process.env.DB_NAME!,
    },
};
