const dotenv = require('dotenv');
dotenv.config({ path: require('path').resolve(__dirname, '../../.env') });

const PORT = process.env.PORT || 5000;
const ROOT_PATH = process.env.ROOT_PATH || 'uploads';

module.exports = { PORT, ROOT_PATH };
