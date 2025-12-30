const express = require("express");
const db = require("./db");

const router = express.Router();

router.post("/", (req, res) => {
try {
const { user_id, items, total } = req.body;

if (!user_id || !items || !items.length || !total) {
return res.status(400).json({ error: "Missing data" });
}

const code = "ORD-" + Date.now();

db.query(
"INSERT INTO orders (user_id, order_code, total, status, created_at) VALUES (?,?,?,?,NOW())",
[user_id, code, total, "Processing"],
(err, result) => {
if (err) {
return res.status(500).json({ error: err.message });
}

const orderId = result.insertId;

const values = items.map(i => [
orderId,
i.name,
i.qty,
i.price
]);

db.query(
"INSERT INTO order_items (order_id, item_name, quantity, price) VALUES ?",
[values],
(err2) => {
if (err2) {
return res.status(500).json({ error: err2.message });
}

res.json({
success: true,
order_code: code
});
}
);
}
);
} catch (e) {
res.status(500).json({ error: "Server error" });
}
});

router.get("/", (req, res) => {
db.query("SELECT * FROM orders", (err, rows) => {
if (err) return res.status(500).json({ error: err.message });
res.json(rows);
});
});

router.put("/:id", (req, res) => {
db.query(
"UPDATE orders SET status=? WHERE id=?",
[req.body.status, req.params.id],
(err) => {
if (err) return res.status(500).json({ error: err.message });
res.json({ success: true });
}
);
});

router.delete("/:id", (req, res) => {
db.query(
"DELETE FROM orders WHERE id=?",
[req.params.id],
(err) => {
if (err) return res.status(500).json({ error: err.message });
res.json({ success: true });
}
);
});

module.exports = router;

