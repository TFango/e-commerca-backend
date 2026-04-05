import { User } from "./user";
import { AuthCode } from "./authCode";
import { Order } from "./order";
import "@/models";

User.hasMany(AuthCode, {
  foreignKey: "userId",
});

AuthCode.belongsTo(User, {
  foreignKey: "userId",
});

User.hasMany(Order, {
  foreignKey: "userId",
});

Order.belongsTo(User, {
  foreignKey: "userId",
});
