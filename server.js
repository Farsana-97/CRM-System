import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import userRouter from './routes/userRoutes.js'
import customerRouter from './routes/customerRoutes.js'
import caseRouter from './routes/caseRoutes.js'



const app = express()
dotenv.config()

app.use(express.json())


// Routes 

app.use("/api/users", userRouter);
app.use("/api/customers", customerRouter);
app.use("/api/cases", caseRouter);


mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log('MongoDB Connected...')
})


app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`)
})