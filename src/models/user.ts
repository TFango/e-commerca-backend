import { DataTypes, Model } from "sequelize";
import { sequelize } from "@/lib/db";

export class User extends Model {
  declare id: number;
  declare email: string;
}

User.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
  },
  {
    sequelize,
    modelName: "user",
  },
);
