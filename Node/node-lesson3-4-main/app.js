import express from 'express';
import { config } from "dotenv";

import userRouter from './routes/user.route.js';
import bookRouter from './routes/book.route.js';
config();


const app = express();
app.use(express.json()); // JSON כדי לקבל אוביקט
app.use(express.urlencoded({ extended: true })); // כדי לקבל קבצים


app.use('/users', userRouter);
app.use('/books', bookRouter);

app.all('/', (req, res) => {
    res.send("Welcome to the Library API!");
});

// התחלת השרת

const port = process.env.PORT ?? 3000;
app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
});
