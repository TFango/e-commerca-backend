import { DataTypes, Model } from "sequelize";
import { sequelize } from "@/lib/db";

export class AuthCode extends Model {
  declare id: number;
  declare userId: number;
  declare code: string;
  declare expiresAt: Date;
  declare used: boolean;
}

AuthCode.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    code: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    expiresAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    used: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
  },
  {
    sequelize,
    modelName: "auth_code",
  },
);
