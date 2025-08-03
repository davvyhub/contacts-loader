import 'dotenv/config';
import express from 'express';
import contactsRouter from './routes/contacts.js';

const app = express();
app.use(express.json());
app.use('/api/contacts', contactsRouter);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log('Server running on 4000'));
