import { Router } from "express";
import { pool } from "@workspace/db";

const router = Router();

router.get("/products", async (_req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM products WHERE active = true ORDER BY type, created_at`
    );
    res.json({ data: result.rows });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/products/all", async (req, res) => {
  const password = req.headers["x-admin-password"];
  if (password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  try {
    const result = await pool.query(
      `SELECT * FROM products ORDER BY type, created_at`
    );
    res.json({ data: result.rows });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.put("/products/:id", async (req, res) => {
  const password = req.headers["x-admin-password"];
  if (password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  const { id } = req.params;
  const {
    title, description, price, original_price,
    badge, active, duration, students, rating,
    reviews, level, includes, options, tags
  } = req.body;

  try {
    const result = await pool.query(
      `UPDATE products SET
        title = COALESCE($1, title),
        description = COALESCE($2, description),
        price = COALESCE($3, price),
        original_price = $4,
        badge = $5,
        active = COALESCE($6, active),
        duration = $7,
        students = $8,
        rating = $9,
        reviews = $10,
        level = $11,
        includes = COALESCE($12, includes),
        options = COALESCE($13, options),
        tags = COALESCE($14, tags),
        updated_at = NOW()
      WHERE id = $15
      RETURNING *`,
      [title, description, price, original_price, badge, active,
       duration, students, rating, reviews, level,
       includes, options, tags, id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.json({ data: result.rows[0] });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/products", async (req, res) => {
  const password = req.headers["x-admin-password"];
  if (password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  const {
    id, type, title, description, price, original_price,
    tags, badge, gradient, accent, active,
    duration, students, rating, reviews, level, includes, options
  } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO products
        (id, type, title, description, price, original_price, tags, badge, gradient, accent, active, duration, students, rating, reviews, level, includes, options)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18)
       RETURNING *`,
      [id, type, title, description, price, original_price ?? null,
       tags ?? [], badge ?? null, gradient ?? 'from-slate-700/50 to-slate-600/50',
       accent ?? 'text-gray-300', active ?? true,
       duration ?? null, students ?? null, rating ?? null,
       reviews ?? null, level ?? null,
       includes ?? [], options ?? []]
    );
    res.status(201).json({ data: result.rows[0] });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/products/:id", async (req, res) => {
  const password = req.headers["x-admin-password"];
  if (password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  const { id } = req.params;
  try {
    await pool.query(`DELETE FROM products WHERE id = $1`, [id]);
    res.json({ success: true });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
