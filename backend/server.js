import express from "express";
import cors from "cors";
import db, { saveDatabase, query } from "./database.js";

const PORT = 3001;

const app = express();

app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {
  res.send("crm api is working");
});

app.get("/clients", (req, res) => {
  const clients = query(`SELECT * FROM clients`);
  res.json(clients);
});

app.get("/requests", (req, res) => {
  const requests = query(`
    SELECT requests.*, clients.name AS client_name 
    FROM requests 
    JOIN clients 
    ON requests.client_id = clients.id`);
  res.json(requests);
});

app.post("/clients", (req, res) => {
  const { name, phone, email } = req.body;

  if (typeof name != "string" || !name.trim()) {
    return res.status(400).json({
      message: "Имя клиента обязательно",
    });
  }

  db.run(`INSERT INTO clients (name, phone, email) VALUES (?, ?, ?)`, [
    name,
    phone || "",
    email || "",
  ]);

  saveDatabase();

  res.status(201).json({
    message: "Клиент успешно добавлен",
  });
});

app.post("/requests", (req, res) => {
  const { client_id, title } = req.body;

  if (
    typeof title != "string" ||
    !title.trim() ||
    !Number.isInteger(client_id)
  ) {
    return res.status(400).json({
      message: " Заполните обязательные поля",
    });
  }

  db.run(`INSERT INTO requests (client_id, title) VALUES (?, ?)`, [
    client_id,
    title,
  ]);

  saveDatabase();

  res.status(201).json({
    message: "Заявка успешно создана",
  });
});

app.listen(PORT, () => {
  console.log(`Server started: http://localhost:${PORT}`);
});
