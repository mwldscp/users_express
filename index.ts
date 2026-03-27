import 'dotenv/config';

import express, { Request, Response } from "express";
import {router as movieRouter} from './routes/movies.ts';
import {routerUser as routerUser} from './routes/users.ts'
import mongoose from "mongoose";
const app = express();

app.use(express.json())

const PORT = process.env.PORT;

const MONGO_URI = process.env.MONGO_URI
app.use('/movies', movieRouter)
app.use('/users', routerUser)
app.use((_req: Request, res: Response) => {
    res.status(404).json({message: 'Route not found'});
});

if(MONGO_URI && PORT){
  mongoose.connect(MONGO_URI).then(()=>{
    console.log('Connected to MongoDB')
    app.listen(PORT, () => {
      console.log(`server running on http://localhost:${PORT}`);
    });
  }).catch((error)=>{
    console.error('MongoDB connection error:', error);
    process.exit(1);
  })
}

