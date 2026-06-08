const express = require("express");
const cors = require("cors");

const swaggerUi = require(
  "swagger-ui-express"
);

const swaggerSpec = require(
  "../swagger"
);

const authRoutes = require(
  "./routes/authRoutes"
);

const taskRoutes = require(
  "./routes/taskRoutes"
);

const errorHandler = require(
  "./middleware/errorMiddleware"
);

const app = express();

app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "API Running"
  });
});

app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
);

app.use(
  "/api/v1/auth",
  authRoutes
);

app.use(
  "/api/v1/tasks",
  taskRoutes
);

app.use(errorHandler);

module.exports = app;