import express from 'express';
import bodyParser from 'body-parser';

const app = express();
const PORT = 3000;

app.use(bodyParser.json());

//creating a GET request to the root route
app.get('/', (req, res) => {
    console.log('GET request received at /');
    res.send('Hello server');
});

// creating a listening server on port 3000
app.listen(PORT, () => console.log(`Server running on port: http://localhost:${PORT}`));