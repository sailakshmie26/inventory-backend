import dotenv from 'dotenv'
import express from 'express';
import cors from 'cors'
import inventoryRouter from './routes/inventoryRoutes.js'
import { errorHandler } from './middleware/errorHandler.js';

dotenv.config()

const app = express();
app.use(cors());
app.use(express.json())

app.use('/inventory', inventoryRouter)

app.use(errorHandler)

const port = process.env.PORT || 5000;

app.listen(port, () => {
    console.log(`Server started on port ${port}`)
})