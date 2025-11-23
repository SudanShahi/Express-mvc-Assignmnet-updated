let users = [
  { id: 1, name: 'Alice', email: 'alice@email.com' },
  { id: 2, name: 'Bob', email: 'bob@email.com' }
];

function getAllUsers() {
  return users;
}
function getUserById(id) {
  return users.find(u => u.id === id);
}
function addUser(user) {
  user.id = users.length ? (users[users.length - 1].id + 1) : 1;
  users.push(user);
  return user;
}
function updateUser(id, data) {
  const user = getUserById(id);
  if (!user) return null;
  user.name = data.name || user.name;
  user.email = data.email || user.email;
  return user;
}
function deleteUser(id) {
  const idx = users.findIndex(u => u.id === id);
  if (idx === -1) return false;
  users.splice(idx, 1);
  return true;
}

module.exports = { getAllUsers, getUserById, addUser, updateUser, deleteUser };
