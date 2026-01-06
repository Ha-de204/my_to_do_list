import React , { useState, useEffect } from 'react';
import {TodoForm} from './TodoForm';
import axios from 'axios';
import {Todo} from './Todo';
import {EditTodoForm} from './EditTodoForm';


export const TodoWrapper = () => {
    const [todos, setTodos] = useState([]);

    // lay toan bo du lieu danh sach Todo ben Backend khi load 
    useEffect(() => {
        const fetchTodos = async () => {
            try {
                const res = await axios.get('http://localhost:5000/getTodos');
                setTodos(res.data);
            } catch (e) {
                console.error("Lỗi khi tải dữ liệu:", e);
            }
        };
        fetchTodos();
    }, []);

    const addTodo = async (todo) => {
        if (todo.trim() !== "") { 
            try {
                const res = await axios.post('http://localhost:5000/add', {
                    task: todo,
                    completed: false
                });
            setTodos([...todos, res.data]); 
            } catch (e) {
                console.error("Lỗi khi thêm:", e);
            }
           
        }
    };

    const toggleComplete = async (id) => {
        const todoToUpdate = todos.find(t => t._id === id);
        try {
            const res = await axios.put(`http://localhost:5000/update/${id}`, {
                completed: !todoToUpdate.completed
            });
            setTodos(todos.map(todo => todo._id === id ? res.data : todo));
        } catch (e) {
            console.error("Lỗi khi cập nhật trạng thái:", e);
        }
    };

    const deleteTodo = async (id) => {
        const confirmDelete = window.confirm("Bạn có chắc chắn muốn xóa công việc này không?");

        if (confirmDelete) {
            try {
                await axios.delete(`http://localhost:5000/delete/${id}`);
                setTodos(todos.filter(todo => todo._id !== id));
            } catch (e) {
                console.error("Lỗi khi xóa:", e);
                alert("Không thể xóa, vui lòng thử lại!");
            }
        }
    };

    const editTodo = id => {
        setTodos(todos.map(todo => todo._id === id ? {...todo, isEditing: !todo.isEditing} : todo));
    };

    const editTask = async (task, id) => {
        try {
            const res = await axios.put(`http://localhost:5000/update/${id}`, {
                task: task
            });
            setTodos(todos.map(todo => todo._id === id ? {...res.data, isEditing: false} : todo));
        } catch (e) {
            console.error("Lỗi khi sửa nội dung:", e);
        }
    };

    const editingTodo = todos.find(todo => todo.isEditing);

    return (
        <div className="TodoWrapper"> 
            {editingTodo ? (
                <div className="edit-screen-container">
                    <h1>Edit Todo</h1>
                    <EditTodoForm editTodo={editTask} task={editingTodo} />
                    <button className="cancel-btn" onClick={() => editTodo(editingTodo._id)}>
                        Cancel
                    </button>
                </div>
            ) : (
                <>
                    <h1>Daily To_do List</h1>
                    <TodoForm addTodo={addTodo} />
                    {todos.map((todo) => (
                        <Todo 
                            key={todo._id}
                            task={todo} 
                            toggleComplete={toggleComplete}
                            deleteTodo={deleteTodo} 
                            editTodo={editTodo}
                        />
                    ))}
                </>
            )}
        </div>
    );
}