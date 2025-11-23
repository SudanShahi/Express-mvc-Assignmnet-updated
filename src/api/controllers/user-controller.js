const userModel = require('../models/user-model');

exports.getAllUsers = (req, res) => {
  res.json(userModel.getAllUsers());
};

exports.getUserById = (req, res) => {
  const id = Number(req.params.id);
  const user = userModel.getUserById(id);
  if (!user) return res.status(404).json({ error: 'User Not Found' });
  res.json(user);
};

exports.createUser = (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) return res.status(400).json({ error: 'Name and Email Required' });
  const newUser = userModel.addUser({ name, email });
  res.status(201).json(newUser);
};

exports.updateUser = (req, res) => {
  const id = Number(req.params.id);
  const updated = userModel.updateUser(id, req.body);
  if (!updated) return res.status(404).json({ error: 'User Not Found' });
  res.json(updated);
};

exports.deleteUser = (req, res) => {
  const id = Number(req.params.id);
  const deleted = userModel.deleteUser(id);
  if (!deleted) return res.status(404).json({ error: 'User Not Found' });
  res.json({ message: 'User Deleted' });
};
