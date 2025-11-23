let cats = [
  { id: 1, name: 'Milo' },
  { id: 2, name: 'Oscar' }
];

function getAllCats() {
  return cats;
}
function getCatById(id) {
  return cats.find(c => c.id === id);
}
function addCat(cat) {
  cat.id = cats.length ? cats[cats.length - 1].id + 1 : 1;
  cats.push(cat);
  return cat;
}
function updateCat(id, data) {
  const cat = getCatById(id);
  if (!cat) return null;
  cat.name = data.name || cat.name;
  return cat;
}
function deleteCat(id) {
  const idx = cats.findIndex(c => c.id === id);
  if (idx === -1) return false;
  cats.splice(idx, 1);
  return true;
}

module.exports = { getAllCats, getCatById, addCat, updateCat, deleteCat };
