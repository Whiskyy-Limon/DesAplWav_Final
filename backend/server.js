// Entry point: loads env, connects DB and starts HTTP server
require('dotenv').config();
const app = require('./app');
const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
