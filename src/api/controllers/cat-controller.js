const catModel = require('../models/cat-model');

exports.getAllCats = (req, res) => {
  res.json(catModel.getAllCats());
};

exports.getCatById = (req, res) => {
  const id = Number(req.params.id);
  const cat = catModel.getCatById(id);
  if (!cat) return res.status(404).json({ error: 'Cat Not Found' });
  res.json(cat);
};

exports.createCat = (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: 'Name Required' });
  const newCat = catModel.addCat({ name });
  res.status(201).json(newCat);
};

exports.updateCat = (req, res) => {
  const id = Number(req.params.id);
  const updated = catModel.updateCat(id, req.body);
  if (!updated) return res.status(404).json({ error: 'Cat Not Found' });
  res.json(updated);
};

exports.deleteCat = (req, res) => {
  const id = Number(req.params.id);
  const deleted = catModel.deleteCat(id);
  if (!deleted) return res.status(404).json({ error: 'Cat Not Found' });
  res.json({ message: 'Cat Deleted' });
};
