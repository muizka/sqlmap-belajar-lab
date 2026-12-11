const alasql = require('alasql');

let initialized = false;

function getDb() {
  if (!initialized) {
    alasql('CREATE TABLE users (id INT, username STRING, password STRING, role STRING, email STRING)');
    alasql('CREATE TABLE products (id INT, name STRING, category STRING, price INT)');

    alasql('INSERT INTO users VALUES ?', [[
      { id: 1, username: 'admin', password: 'SuperRahasia123', role: 'admin', email: 'admin@lab.local' },
      { id: 2, username: 'budi', password: 'password123', role: 'user', email: 'budi@lab.local' },
      { id: 3, username: 'siti', password: 'qwerty123', role: 'user', email: 'siti@lab.local' },
    ]]);

    alasql('INSERT INTO products VALUES ?', [[
      { id: 1, name: 'Laptop Gaming', category: 'Elektronik', price: 15000000 },
      { id: 2, name: 'Kursi Kantor Ergonomis', category: 'Furnitur', price: 850000 },
      { id: 3, name: 'Mouse Wireless', category: 'Elektronik', price: 150000 },
      { id: 4, name: 'Meja Belajar Lipat', category: 'Furnitur', price: 1200000 },
      { id: 5, name: 'Keyboard Mekanik', category: 'Elektronik', price: 650000 },
      { id: 6, name: 'Lampu Meja LED', category: 'Elektronik', price: 120000 },
    ]]);

    initialized = true;
  }
  return alasql;
}

module.exports = { getDb };
