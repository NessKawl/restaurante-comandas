import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Caixa = sequelize.define("Caixa", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    dataHora: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
    },
    valor: {
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    tipo: {
        type: DataTypes.STRING(20),
        allowNull: true,
    },

},
    {
        tableName: "Caixa",
        freezeTableName: true
    }
);

export default Caixa;
