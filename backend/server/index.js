const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json({ limit: "10mb" }));

const dbPath = path.join(__dirname, "..", "data.sqlite");
const db = new sqlite3.Database(dbPath, (error) => {
  if (error) {
    console.error("Falha ao conectar com o banco de dados:", error);
    process.exit(1);
  }
});

const createTable = `
CREATE TABLE IF NOT EXISTS produtos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL,
  descricao TEXT NOT NULL,
  categoria TEXT NOT NULL,
  preco REAL NOT NULL,
  quantidade INTEGER NOT NULL,
  dataFabricacao TEXT NOT NULL,
  dataValidade TEXT NOT NULL,
  foto TEXT,
  latitude REAL,
  longitude REAL
);
`;

db.serialize(() => {
  db.run(createTable);
});

app.get("/produtos", (req, res) => {
  db.all("SELECT * FROM produtos", (error, rows) => {
    if (error) {
      return res.status(500).json({ message: "Erro ao listar produtos." });
    }
    res.json(rows);
  });
});

app.get("/produtos/:id", (req, res) => {
  db.get("SELECT * FROM produtos WHERE id = ?", [req.params.id], (error, row) => {
    if (error) {
      return res.status(500).json({ message: "Erro ao buscar o produto." });
    }
    if (!row) {
      return res.status(404).json({ message: "Produto não encontrado." });
    }
    res.json(row);
  });
});

app.post("/produtos", (req, res) => {
  const {
    nome,
    descricao,
    categoria,
    preco,
    quantidade,
    dataFabricacao,
    dataValidade,
    foto,
    latitude,
    longitude,
  } = req.body;

  const query = `INSERT INTO produtos (
    nome,
    descricao,
    categoria,
    preco,
    quantidade,
    dataFabricacao,
    dataValidade,
    foto,
    latitude,
    longitude
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  db.run(
    query,
    [
      nome,
      descricao,
      categoria,
      preco,
      quantidade,
      dataFabricacao,
      dataValidade,
      foto || null,
      latitude || null,
      longitude || null,
    ],
    function (error) {
      if (error) {
        return res.status(500).json({ message: "Erro ao criar produto." });
      }
      db.get("SELECT * FROM produtos WHERE id = ?", [this.lastID], (err, row) => {
        if (err) {
          return res.status(500).json({ message: "Erro ao buscar produto criado." });
        }
        res.status(201).json(row);
      });
    },
  );
});

app.put("/produtos/:id", (req, res) => {
  const {
    nome,
    descricao,
    categoria,
    preco,
    quantidade,
    dataFabricacao,
    dataValidade,
    foto,
    latitude,
    longitude,
  } = req.body;

  const query = `UPDATE produtos SET
    nome = ?,
    descricao = ?,
    categoria = ?,
    preco = ?,
    quantidade = ?,
    dataFabricacao = ?,
    dataValidade = ?,
    foto = ?,
    latitude = ?,
    longitude = ?
    WHERE id = ?`;

  db.run(
    query,
    [
      nome,
      descricao,
      categoria,
      preco,
      quantidade,
      dataFabricacao,
      dataValidade,
      foto || null,
      latitude || null,
      longitude || null,
      req.params.id,
    ],
    function (error) {
      if (error) {
        return res.status(500).json({ message: "Erro ao atualizar produto." });
      }
      if (this.changes === 0) {
        return res.status(404).json({ message: "Produto não encontrado." });
      }
      db.get("SELECT * FROM produtos WHERE id = ?", [req.params.id], (err, row) => {
        if (err) {
          return res.status(500).json({ message: "Erro ao buscar produto atualizado." });
        }
        res.json(row);
      });
    },
  );
});

app.delete("/produtos/:id", (req, res) => {
  db.run("DELETE FROM produtos WHERE id = ?", [req.params.id], function (error) {
    if (error) {
      return res.status(500).json({ message: "Erro ao excluir produto." });
    }
    if (this.changes === 0) {
      return res.status(404).json({ message: "Produto não encontrado." });
    }
    res.status(204).send();
  });
});

app.listen(3000, () => console.log("API rodando na porta 3000"));
