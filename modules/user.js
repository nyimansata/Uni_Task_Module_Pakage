const users = [];

function createUser(name, email) {
  const id = users.length + 1;
  const user = { id, name, email, createdAt: new Date().toISOString() };
  users.push(user);
  return user;
}

module.exports = { createUser };
