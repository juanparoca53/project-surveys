import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose';
import bodyParser from 'body-parser'

import suveysRoute from './routes/suveys.js'

const app = express()
dotenv.config()
app.use(express.json())
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended:true}))

//DB conecction.

const conectionDb = async () => {
  try {
     await mongoose.connect(process.env.URI_MONGO);
     console.log("✅ Success connection mongo DB")
  } catch (error) {
    console.warn ("⚠️ Error on ", error);
  }
} 

app.use((_, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header(
    'Access-Control-Allow-Headers',
    'Origin, X-Requested-With, Content-Type, Accept'
  );
  next();
});


app.get('/', (req, res) =>{
    return res.send( "Hello World")
});

app.use("/api/v1/suveys", suveysRoute);

app.listen(process.env.PORT, () => {
  console.log(`✅ Listening Port ${process.env.PORT}`);
  conectionDb();
})