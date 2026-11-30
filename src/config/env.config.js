import dotenv from "dotenv";

dotenv.config({ quiet: true });

for (const variable of ["PORT", "NODE_ENV"]) {
  if (!process.env[variable]?.trim()) {
    throw new Error(`Falta la variable de entorno ${variable}. Configurala en el archivo .env.`);
  }
}

export const config = {
  port: process.env.PORT,
  nodeEnv: process.env.NODE_ENV,
};
