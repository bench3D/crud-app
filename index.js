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

const task_data = [
    {
        id: 1,
        title: "Task 1", 
        done: false
    },
        {
        id: 2,
        title: "Task 2", 
        done: false
    },
        {
        id: 3,
        title: "Task 3", 
        done: true
    }
] 
// this returns all the values in the task_data array as JSON when a GET request is made to /tasks
app.get('/tasks', (req, res) => {
    res.json(task_data);
});

app.get('/tasks/:id', (req, res) => {
    const wantedId = Number(req.params.id);
    const task_pick = task_data.find((b) => b.id === wantedId);
    if (!task_pick) {
        return res.status(404).json({ error: `${wantedId} not found` });
    }
    res.json(task_pick);
})

// creating a listening server on port 3000
app.listen(PORT, () => console.log(`Server running on port: http://localhost:${PORT}`));