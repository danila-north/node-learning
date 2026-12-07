import { pool } from "../db.mjs";

export async function getAllNotes() {
  const result = await pool.query("SELECT * FROM notes ORDER BY id");
  return result.rows;
}

export async function getNoteById(id) {
  const result = await pool.query("SELECT * FROM notes WHERE id = $1", [id])
  return result.rows[0] || null;
}

export async function createNote(text) {
  const result = await pool.query("INSERT INTO notes (text) VALUES ($1) RETURNING *", [text]);
  return result.rows[0];
}

export async function updateNote(id, text) {
  const result = await pool.query("UPDATE notes SET text = $1 WHERE id = $2 RETURNING*", [text, id])
  return result.rows[0] || null;
}

export async function deleteNote(id) {
  const result = await pool.query("DELETE FROM notes WHERE id = $1", [id])
  return result.rowCount > 0;
}
