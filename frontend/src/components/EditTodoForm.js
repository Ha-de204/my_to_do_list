import React, {useState} from 'react';

export const EditTodoForm = ({editTodo, task}) => {
    const[value, setValue] = useState(task ? task.task : "");

    const handleSubmit = e => {
        e.preventDefault();
        if (task) {
            editTodo(value, task._id);
            setValue("");
        }
    }

    return (
        <form className='TodoForm' onSubmit={handleSubmit}>
            <input type="text" className="form-input" value={value} placeholder='Cập nhật nhiệm vụ....' onChange={(e) => setValue(e.target.value)} /> 
            <button type="submit" className="form-btn">Save</button>
        </form>
    )
}