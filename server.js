const express = require("express");
const appointmentRoutes = require("./routes");
const logger = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");

const app = express();
const PORT = 4200;

// 1. Logger
app.use(logger);

// 2. Body parser
app.use(express.json());

// 3. Routes
app.use(appointmentRoutes);

// 4. Error handler (EN SON)
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Sunucu ${PORT} portunda çalışıyor`);
});
