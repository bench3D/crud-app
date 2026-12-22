import express from 'express';
import bodyParser from 'body-parser';

const app = express();
const PORT = 3000;

app.use(bodyParser.json());

//creating a GET request to the root route

// Add the endpoint GET / returning JSON that describes your API
app.get('/', (req, res) => {
    console.log('GET request received at /');
    res.json({name: "Task API", version: "1.0", endpoints: ["/tasks"] });
});

// Add GET /health returning { "status": "ok" }
app.get('/health', (req, res) => {
    res.json({ status: "ok" });
});

// creating a listening server on port 3000
app.listen(PORT, () => console.log(`Server running on port: http://localhost:${PORT}`));