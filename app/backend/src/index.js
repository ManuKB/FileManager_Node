const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const { PORT, ROOT_PATH } = require('./config/env');
const fileRoutes = require('./routes/fileRoutes');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger.json');

const app = express();


app.use(cors());
app.use(express.json());

// Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Ensure ROOT_PATH exists
if (!fs.existsSync(ROOT_PATH)) {
  fs.mkdirSync(ROOT_PATH, { recursive: true });
}

app.use('/api', fileRoutes);

app.listen(PORT, () => {
  console.log(`FileManager backend running on port ${PORT}`);
});
