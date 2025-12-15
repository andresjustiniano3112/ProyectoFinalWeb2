const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { sequelize } = require("./models");
const authRoutes = require("./routes/auth.routes");
const testRoutes = require("./routes/test.routes");
const eventRoutes = require("./routes/event.routes");
const inscriptionRoutes = require("./routes/inscription.routes");
const validationRoutes = require("./routes/validation.routes");
const publicRoutes = require("./routes/public.routes");
const userRoutes = require("./routes/user.routes");


const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/auth", authRoutes);
app.use("/test", testRoutes);
app.use("/events", eventRoutes);
app.use("/inscriptions", inscriptionRoutes);
app.use("/validate", validationRoutes);
app.use("/public", publicRoutes);
app.use("/users", userRoutes);



app.get("/", (req, res) => {
  res.json({ message: "API Evento QR funcionando 🚀" });
});

const PORT = process.env.PORT || 3000;

sequelize.sync().then(() => {
  console.log("Base de datos conectada ✔");
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
});
