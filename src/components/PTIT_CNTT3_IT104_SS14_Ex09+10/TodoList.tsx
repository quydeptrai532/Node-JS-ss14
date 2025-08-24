import React, { Component } from "react";
import type { Task } from "./TodoApp";

type Props = {
    tasks: Task[];
    deleteTask: (id: number) => void;
    openEditModal: (task: Task) => void;
    toggleTask: (id: number) => void;
};

export default class TodoList extends Component<Props> {
    render() {
        return (
            <ul>
                {this.props.tasks.map((task) => (
                    <li key={task.id}>
                        <input
                            type="checkbox"
                            checked={task.completed}
                            onChange={() => this.props.toggleTask(task.id)}
                        />
                        <span
                            style={{
                                textDecoration: task.completed ? "line-through" : "none",
                            }}
                        >
                            {task.name}
                        </span>
                        <button onClick={() => this.props.openEditModal(task)}>Sửa</button>
                        <button onClick={() => this.props.deleteTask(task.id)}>Xóa</button>
                    </li>
                ))}
            </ul>
        );
    }
}
