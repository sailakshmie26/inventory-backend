import inventory from "../models/inventoryData.js";

export const addItem = (req, res) => {
  const { name, category } = req.body;

  if (!name || !category) {
    return res
      .status(400)
      .json({ success: false, message: "All fields are required!" });
  }

  const newItem = {
    id: inventory.length + 1,
    name,
    category,
  };

  inventory.push(newItem);
  res.status(201).json({
    success: true,
    message: "Item added successfully",
    data: newItem,
  });
};

export const updateItem = (req, res) => {
  const id = parseInt(req.params.id);
  const { name, category } = req.body;

  const index = inventory.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Item not found!" });
  }
  inventory[index] = { id, name, category };

  res.json({ message: "Item updated", item: inventory[index] });
};

export const deleteItem = (req, res) => {
  const id = parseInt(req.params.id);

  const index = inventory.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Item not found!" });
  }

  inventory.splice(index, 1);
  res.json({ message: "Item deleted." });
};

export const getAllItems = (req, res) => {
  let results = [...inventory];

  const { category, search } = req.query;

  if (category) {
    results = results.filter(
      (item) => item.category.toLowerCase() === category.toLowerCase(),
    );
  }

  if (search) {
    results = results.filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase()),
    );
  }

  res.status(200).json({
    count: results.length,
    data: results,
  });
};

export const getSingleItem = (req, res) => {
  const id = parseInt(req.params.id);
  const item = inventory.find((i) => i.id === id);

  if (!item) {
    return res.json({ success: false, message: "Item not found!" });
  }
  res.status(200).json(item);
};
