import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";
import Pedido from "./Pedido.js";
import Item from "./Item.js";

const ItemPedido = sequelize.define("ItemPedido", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  idPedido: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  idItem: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  precoUnitario: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
},
  {
    tableName: "ItemPedido",
    freezeTableName: true
  }
);

// Relações
Pedido.hasMany(ItemPedido, { foreignKey: "idPedido" });
ItemPedido.belongsTo(Pedido, { foreignKey: "idPedido" });

Item.hasMany(ItemPedido, { foreignKey: "idItem" });
ItemPedido.belongsTo(Item, { foreignKey: "idItem" });

export default ItemPedido;
