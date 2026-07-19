import express from "express";
import swaggerUi from "swagger-ui-express";

import { readFile } from "fs/promises";

const app = express();
const PORT = 3000;
const openapiDocs = JSON.parse(await readFile("./openapi.json", "utf-8"));

app.use(express.json());
app.use("/docs", swaggerUi.serve, swaggerUi.setup(openapiDocs));

let tasks = [
    { id: 1, title: "Learn Express", done: false },
    { id: 2, title: "Build API", done: false },
    { id: 3, title: "Read Swagger Docs", done: true },
];

app.get('/', (req, res) => {
    res.json({
        name: "Task API",
        version: "1.0",
        endpoints: ["/tasks"]
    });
});

app.get('/health', (req, res) => {
    res.json({
        status: "ok"
    });
});

app.get('/tasks', (req, res) => {
    res.json(tasks);
});

app.get('/tasks/:id', (req, res) => {
    const taskId = parseInt(req.params.id);

    const task = tasks.find(t => t.id === taskId);

    if (!task) return res.status(404).json({ error: "Task not found" });

    res.json(task);
});

app.post('/tasks', (req, res) => {
    const { title } = req.body;

    if (!title) return res.status(400).json({ error: "Title is required" });

    const newTask = {
        id: tasks.length ? Math.max(...tasks.map(t => t.id)) + 1 : 1,
        title: title,
        done: false,
    };

    tasks.push(newTask);

    res.status(201).json({ message: "Task created successfully", newTask});
});

app.put('/tasks/:id', (req, res) => {
    const taskId = parseInt(req.params.id);

    const { title, done } = req.body;

    const updatedTask = tasks.find(t => t.id === taskId);

    if (!updatedTask) return res.status(404).json({ error: "Task not found" });

    if (title !== undefined) updatedTask.title = title;
    if (done !== undefined) updatedTask.done = done;

    res.status(200).json({ message: "Task updated successfully", updatedTask});
});

app.delete('/tasks/:id', (req, res) => {
    const taskId = parseInt(req.params.id);

    const deletedTask = tasks.findIndex(t => t.id === taskId);

    if (deletedTask === -1) return res.status(404).json({ message: "Task not found" });

    tasks.splice(deletedTask, 1);
    res.status(204).json({ message: "Task deleted successfully" });
});

app.listen(PORT, () => {
    console.log(`Server running on port: ${PORT}`);
});