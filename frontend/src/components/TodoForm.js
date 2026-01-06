import React, {useState} from 'react';

export const TodoForm = ({addTodo}) => {
    const[value, setValue] = useState("");

    const handleSubmit = e => {
        e.preventDefault();
        addTodo(value);
        setValue("");
    }

    return (
        <form className='TodoForm' onSubmit={handleSubmit}>
            <input type="text" className="form-input" value={value} placeholder='Nhập nhiệm vụ....' onChange={(e) => setValue(e.target.value)} /> 
            <button type="submit" className="form-btn">Add</button>
        </form>
    )
}