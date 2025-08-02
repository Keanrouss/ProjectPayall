import express from 'express';
import mongoose from "mongoose"
import 'dotenv/config'
import cors from 'cors';
import contractorRoutes from './routes/contractorRoute.js';
import clientRoutes from './routes/clientRoute.js';
import paymentRoutes from './routes/paymentRoute.js';


const app = express();
const PORT = process.env.PORT
app.use(cors());

mongoose.connect(process.env.MONGO_URL) //added after adding the env isolation method.
console.log("connected")

app.use(express.json());


app.use('/contractor', contractorRoutes);
app.use('/client', clientRoutes);
app.use('/payments', paymentRoutes);

app.listen(3000, () => {
        console.log(`Listening on port http://localhost:${3000}`);

});