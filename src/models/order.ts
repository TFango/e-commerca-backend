import { DataTypes, Model } from "sequelize";
import { sequelize } from "@/lib/db";

export class Order extends Model {
  declare id: number;
  declare userId: number;
  declare productId: number;
  declare status: string;
  declare mpPaymentId: string;
}

Order.init(
  {
    id: {
      type: DataTypes.NUMBER,
      autoIncrement: true,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    productId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "pending",
    },
    mpPaymentId: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "order",
  },
);
