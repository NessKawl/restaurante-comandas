import Item from "../models/Item.js";

// Criar novo item
export async function createItem(req, res) {
  try {
    const { nome, preco, estoque } = req.body;
    const item = await Item.create({ nome, preco, estoque });
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

// Listar todos os itens
export async function getItems(req, res) {
  try {
    const itens = await Item.findAll();
    res.json(itens);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// Buscar item por ID
export async function getItem(req, res) {
  try {
    const item = await Item.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: "Item não encontrado" });
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// Atualizar item
export async function updateItem(req, res) {
  try {
    const { nome, preco, estoque } = req.body;
    const [rows] = await Item.update(
      { nome, preco, estoque },
      { where: { id: req.params.id } }
    );
    if (!rows) return res.status(404).json({ error: "Item não encontrado" });
    const updated = await Item.findByPk(req.params.id);
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

// Deletar item
export async function deleteItem(req, res) {
  try {
    const rows = await Item.destroy({ where: { id: req.params.id } });
    if (!rows) return res.status(404).json({ error: "Item não encontrado" });
    res.json({ message: "Item removido com sucesso" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
