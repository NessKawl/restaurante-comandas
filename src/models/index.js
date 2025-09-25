import sequelize from "../config/database.js";
import Usuario from "./Usuario.js";
import Item from "./Item.js";
import Pedido from "./Pedido.js";
import ItemPedido from "./ItemPedido.js";
import Caixa from "./Caixa.js";

// As associações já estão nos próprios arquivos.

const initDb = async () => {
  try {
    await sequelize.authenticate();
    console.log("Conexão estabelecida com sucesso.");
    await sequelize.sync({ alter: true }); // ou { force: true } para recriar
    console.log("Modelos sincronizados.");
  } catch (err) {
    console.error("Erro ao conectar:", err);
  }
};

export { sequelize, initDb, Usuario, Item, Pedido, ItemPedido, Caixa };
