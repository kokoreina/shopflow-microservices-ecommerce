import express from 'express';
import router from './routes/orders';
import { init } from './db/connection';
await init();
const app = express();
app.use(express.json(), router);
app.listen(3004);
