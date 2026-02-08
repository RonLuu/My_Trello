import dotenv from 'dotenv'
import express from 'express'
import authRoute from './routes/auth.route.js'
import boardRoute from './routes/board.route.js'
import { initialiseFireStoreDB } from './database/firebase.js'

dotenv.config()
const PORT = process.env.PORT || 5000
const app = express()
app.use(express.json())

app.use("/api/auth",authRoute)
app.use("/api/boards",boardRoute)

app.listen(PORT, ()=>{
    console.log("App is listening on", PORT)
    initialiseFireStoreDB()
})