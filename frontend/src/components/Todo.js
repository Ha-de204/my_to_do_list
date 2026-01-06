import React, { useState } from 'react';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faPenToSquare} from '@fortawesome/free-solid-svg-icons';
import {faTrash} from '@fortawesome/free-solid-svg-icons';

export const Todo = ({task, toggleComplete, deleteTodo, editTodo}) => {
    const [showActions, setShowActions] = useState(true);

    if (!task) return null;

    return (
        <div className={`Todo ${showActions ? 'show-actions' : ''}`}>
            <p 
                className={`todo-text ${task.completed ? 'completed' : ""}`}
                onClick={() => {
                    toggleComplete(task._id);
                    setShowActions(!showActions); 
                }}
            >
                {task.task}
            </p>
            <div className="todo-actions"> 
                <FontAwesomeIcon 
                    className="edit-icon" 
                    icon={faPenToSquare} 
                    onClick={(e) => {
                        e.stopPropagation();
                        editTodo(task._id);
                    }}
                />
                <FontAwesomeIcon 
                    className="delete-icon" 
                    icon={faTrash} 
                    onClick={(e) => {
                        e.stopPropagation();
                        deleteTodo(task._id);
                    }}
                />
            </div>
        </div>
    )
}