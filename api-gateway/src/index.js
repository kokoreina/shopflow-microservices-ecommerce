import express from 'express';
import proxy from './routes/proxy.js';
const app = express();
app.use(proxy);
app.listen(3000);
