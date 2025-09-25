
import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Item = sequelize.define("Item", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  nome: {
    type: DataTypes.STRING(50),
    allowNull: false,
  },
  preco: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  estoque: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
},
  {
    tableName: "Item",
    freezeTableName: true
  }
);

export default Item;
