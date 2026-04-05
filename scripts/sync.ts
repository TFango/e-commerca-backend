import { sequelize } from "../src/lib/db";
import "../src/models";

async function main() {
  await sequelize.sync({ alter: true });
  console.log("DB sincronizada");
}

main();