import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });
export const sequelize = new Sequelize(process.env.DATABASE_URL!, {
  dialect: "postgres",
  protocol: "postgres",
  logging: false,
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false,
    },
  },
});

export async function connectDB() {
  try {
    await sequelize.authenticate();
    console.log("DB conectada");
  } catch (error) {
    console.error("Error DB:", error);
  }
}
