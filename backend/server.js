require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log("Đã kết nối MongoDB Atlas thành công"))
    .catch(e => console.log("Lỗi kết nối:", e));

const todoSchema = new mongoose.Schema({
    task: String,
    completed: Boolean,
});

const TodoModel = mongoose.model('Todo', todoSchema);

app.get('/getTodos', async (req, res) => {
   try {
        const todos = await TodoModel.find();
        res.json(todos);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/add', async (req, res) => {
    try {
        const newTodo = new TodoModel(req.body);
        const savedTodo = await newTodo.save();
        res.status(200).json(savedTodo);
    } catch (err) {
        console.error("Lỗi lưu DB:", err);
        res.status(500).json(err);
    }
});

app.delete('/delete/:id', async (req, res) => {
   try {
        await TodoModel.findByIdAndDelete(req.params.id);
        res.json({ message: "Deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put('/update/:id', async (req, res) => {
    try {
        const updatedTodo = await TodoModel.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true }
        );
        res.json(updatedTodo);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(5000, () => console.log("Server running on port 5000"));
