const express = require('express')
require('dotenv').config()
const app = express()
const cors = require('cors');
const port = 7000

app.use(cors());

app.use(cors({
    origin: [
    "http://localhost:5173",
    "https://front-end-task-sage.vercel.app"
  ],

  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  credentials: true
}));
app.use(express.json());
// ------------------------------------------------

const dbUsername = process.env.DB_USERNAME ;
const dbPassword = process.env.DB_PASSWORD ;
const dbName = process.env.DB_NAME ;

const { MongoClient, ServerApiVersion } = require('mongodb');

const uri = `mongodb+srv://${dbUsername}:${dbPassword}@cluster0.qtemx5j.mongodb.net/${dbName}?retryWrites=true&w=majority&appName=Cluster0`;


// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

// ################################################################################

let allEquipmentCollection;


// routes import secton ----------------
const equipmentsRoutes = require('./routes/equipments/equipments');

client.connect()
  .then(() => {
    const db = client.db(dbName);
    allEquipmentCollection = db.collection('equipments');
 

 app.use('/api', equipmentsRoutes(allEquipmentCollection));



});
// ################################################################################

// test port section -------------------------------------------

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
