const express = require("express");
const app = express();
const cors = require("cors");
const pool = require("./db");
const bcrypt = require("bcrypt");
const session = require("express-session");
const Order = require("./utils/Order")
const {isAuth, isOwner} = require("./middleware/auth");

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));
app.use(express.json());

app.use(session({
  name: "sid",
  secret: "super_secret_key",
  resave: false,
  saveUninitialized: false,
  cookie:{
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    maxAge: 1000 * 60 * 60
  }
}))

app.post("/register", async (req, res) => {
  const { fname, lname, email, password } = req.body;

  try{
    const hashedpassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
      'INSERT INTO "user" (first_name,last_name, email, password) VALUES ($1,$2, $3 ,$4) RETURNING *',
      [fname, lname, email, hashedpassword]
    );

    res.json(result.rows[0]);
  }catch(err){
    console.error(err);
    res.status(500).send('error inserting');
  }
});

app.post("/login" , async (req,res) =>{
  const {email, password } = req.body;

  try {
    const result = await pool.query(
      'SELECT * FROM "user" WHERE email = $1',
      [email]
    );

    const user = result.rows[0];

    if(!user){
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    if(!user){
      return res.status(401).json({ message: "Invalid email or password"});
    }

    const ismatch = await bcrypt.compare(password, user.password);

    if(!ismatch){
      return res.status(401).json({ message: "Invalid email or password"})
    }

    req.session,user = {
      id: user.id,
      email:user.email,
      role: user.role
    };

    res.json({
      message: "Login successful"
    });

  } catch(err){
    console.error(err);
    res.status(500).send("server error");
  }
});
//cart
app.post("/cart/add", isAuth, async (req, res) => {
  const { productId } = req.body;
  const userId = req.session.user.id;

  try {
    const existing = await pool.query(
      "SELECT * FROM cart_items WHERE user_id = $1 AND product_id = $2",
      [userId, productId]
    );

    if (existing.rows.length > 0) {
      await pool.query(
        "UPDATE cart_items SET quantity = quantity + 1 WHERE user_id = $1 AND product_id = $2",
        [userId, productId]
      );
    } else {
      await pool.query(
        "INSERT INTO cart_items (user_id, product_id) VALUES ($1, $2)",
        [userId, productId]
      );
    }

    res.json({ message: "Added to cart" });

  } catch (err) {
    console.error(err);
    res.status(500).send("error");
  }
});

app.get("/cart", isAuth, async (req, res) => {
  const userId = req.session.user.id;

  try {
    const result = await pool.query(`
      SELECT 
        cart_items.id,
        cart_items.product_id,
        cart_items.quantity,
        products.name,
        products.price,
        products.image_url
      FROM cart_items
      JOIN products ON cart_items.product_id = products.id
      WHERE cart_items.user_id = $1
    `, [userId]);

    res.json(result.rows);

  } catch (err) {
    console.error(err);
    res.status(500).send("error");
  }
});

app.delete("/cart/remove/:id", isAuth, async (req, res) => {
  const userId = req.session.user.id;
  const itemId = req.params.id;

  try {
    await pool.query(
      "DELETE FROM cart_items WHERE id = $1 AND user_id = $2",
      [itemId, userId]
    );

    res.json({ message: "Removed" });

  } catch (err) {
    console.error(err);
    res.status(500).send("error");
  }
});

//owner dashboard
app.post("/addproducts",isOwner, async (req,res) =>{
  const { name, description, price, image_url, category} = req.body;

  try{
    await pool.query(
      `Insert INTO product (name, description, price, image_url, category) VALUES ($1,$2,$3,$4,$5)`,
      [name, description, price, image_url, category]
    );

    res.json({ message: "Product added"});
  } catch(err){
    console.error(err);
    res.status(500).send("error");
  }
})

app.get("/analytics/total", async (req, res) =>{
  try{
    const result = await pool.query(`
      SELECT SUM(total) AS revenue FROM orders`
    );

    res.json(result.row[0]);
  } catch(err){
    console.error(err);
    res.status(500).send("error");
  }
})

app.get("/analytics/top-products", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        products.name,
        SUM(order_items.quantity) AS total_sold
      FROM order_items
      JOIN products ON order_items.product_id = products.id
      JOIN orders ON order_items.order_id = orders.id
      WHERE DATE_TRUNC('month', orders.created_at) = DATE_TRUNC('month', NOW())
      GROUP BY products.name
      ORDER BY total_sold DESC
      LIMIT 5
    `);

    res.json(result.rows);

  } catch (err) {
    console.error(err);
    res.status(500).send("error");
  }
});

console.log("isOwner type:", typeof isOwner);
app.get("/analytics/:type", isOwner, async (req, res) => {
  const { type } = req.params;

  let query;

  if (type === "weekly") {
    query = `
      SELECT 
        DATE(created_at) AS date,
        SUM(total) AS revenue
      FROM orders
      WHERE created_at >= NOW() - INTERVAL '7 days'
      GROUP BY DATE(created_at)
      ORDER BY date
    `;
  }

  else if (type === "monthly") {
    query = `
      SELECT 
        TO_CHAR(DATE_TRUNC('month', created_at), 'YYYY-MM') AS date,
        SUM(total) AS revenue
      FROM orders
      GROUP BY DATE_TRUNC('month', created_at)
      ORDER BY DATE_TRUNC('month', created_at)
    `;
  }

  else if (type === "yearly") {
    query = `
      SELECT 
        TO_CHAR(DATE_TRUNC('year', created_at), 'YYYY') AS date,
        SUM(total) AS revenue
      FROM orders
      GROUP BY DATE_TRUNC('year', created_at)
      ORDER BY DATE_TRUNC('year', created_at)
    `;
  }

  else {
    return res.status(400).json({ message: "Invalid type" });
  }

  try {
    const result = await pool.query(query);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("error");
  }
});

app.get("/admin/orders", isOwner, async (req,res) =>{
  try{
    const result = await pool.query(`
      SELECT order.id as order_id, users.email, orders.total, orders.created_at
      FROM orders
      JOIN users ON orders.user_id = users.id
      ORDER BY orders.created_at DESC
    `);
    res.json(result.rows);
  }catch (err){
    console.error(err)
    res.status(500).send("error");
  }
});

//user dashboard 
app.get("/orders", isAuth, async (req, res) => {
  const userId = req.session.user.id;

  try {
    const result = await pool.query(`
      SELECT 
        orders.id AS order_id,
        orders.total,
        orders.created_at,
        products.name,
        products.image_url,
        order_items.quantity
      FROM orders
      JOIN order_items ON orders.id = order_items.order_id
      JOIN products ON order_items.product_id = products.id
      WHERE orders.user_id = $1
      ORDER BY orders.created_at DESC
    `, [userId]);

    res.json(result.rows);

  } catch (err) {
    console.error(err);
    res.status(500).send("error");
  }
});

  app.post("/logout", (req,res) =>{
    req.session.destroy(() => {
      res.json({ message: "Logged out"});
    })
  });

  app.listen(8080, () =>{
    console.log("server is running");
  });