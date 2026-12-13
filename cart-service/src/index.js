import express from 'express';
import router from './routes/cartRoutes.js';
import { init } from './db/connection.js';
await init();
const app = express();
app.use(express.json(), router);
app.listen(3003);
