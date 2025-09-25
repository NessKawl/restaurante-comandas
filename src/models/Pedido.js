import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";
import Usuario from "./Usuario.js";

const Pedido = sequelize.define("Pedido", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  idAtendente: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  dataHora: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  situacao: {
    type: DataTypes.ENUM("EM_PREPARO", "PAGAMENTO_PENDENTE", "PAGO"),
    defaultValue: "EM_PREPARO",
  },
},
  {
    tableName: "Pedido",
    freezeTableName: true
  }
);

// Relação com Usuario
Usuario.hasMany(Pedido, { foreignKey: "idAtendente" });
Pedido.belongsTo(Usuario, { foreignKey: "idAtendente", as: "atendente" });

export default Pedido;
