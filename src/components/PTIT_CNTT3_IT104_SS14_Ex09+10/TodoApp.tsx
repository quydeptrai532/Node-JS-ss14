import React, { Component } from "react";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";

export interface Task {
    id: number;
    name: string;
    completed: boolean;
}

type State = {
    tasks: Task[];
    showEditModal: boolean;
    editingTask: Task | null;
};

export default class TodoApp extends Component<object, State> {
    constructor(props: object) {
        super(props);
        this.state = {
            tasks: JSON.parse(localStorage.getItem("tasks") || "[]"),
            showEditModal: false,
            editingTask: null,
        };
    }

    saveToStorage(tasks: Task[]) {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }

    addTask = (name: string) => {
        if (!name.trim()) {
            alert("Tên công việc không được để trống");
            return;
        }
        if (this.state.tasks.find((t) => t.name === name)) {
            alert("Tên công việc đã tồn tại");
            return;
        }

        const newTask: Task = {
            id: Date.now(),
            name,
            completed: false,
        };

        const updated = [...this.state.tasks, newTask];
        this.setState({ tasks: updated });
        this.saveToStorage(updated);
    };

    deleteTask = (id: number) => {
        const updated = this.state.tasks.filter((t) => t.id !== id);
        this.setState({ tasks: updated });
        this.saveToStorage(updated);
    };

    openEditModal = (task: Task) => {
        this.setState({ showEditModal: true, editingTask: { ...task } });
    };

    closeEditModal = () => {
        this.setState({ showEditModal: false, editingTask: null });
    };

    handleEditChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (this.state.editingTask) {
            this.setState({
                editingTask: { ...this.state.editingTask, name: e.target.value },
            });
        }
    };

    saveEditTask = () => {
        const { editingTask, tasks } = this.state;
        if (!editingTask || !editingTask.name.trim()) {
            alert("Tên công việc không được để trống");
            return;
        }
        if (tasks.find((t) => t.name === editingTask.name && t.id !== editingTask.id)) {
            alert("Tên công việc đã tồn tại");
            return;
        }

        const updated = tasks.map((t) =>
            t.id === editingTask.id ? { ...t, name: editingTask.name } : t
        );

        this.setState({ tasks: updated, showEditModal: false, editingTask: null });
        this.saveToStorage(updated);
    };

    toggleTask = (id: number) => {
        const updated = this.state.tasks.map((t) =>
            t.id === id ? { ...t, completed: !t.completed } : t
        );
        this.setState({ tasks: updated });
        this.saveToStorage(updated);
    };

    render() {
        const { tasks, showEditModal, editingTask } = this.state;
        const completedCount = tasks.filter((t) => t.completed).length;

        return (
            <div className="container">
                <h2>Todo App</h2>
                <TodoForm addTask={this.addTask} />
                <TodoList
                    tasks={tasks}
                    deleteTask={this.deleteTask}
                    openEditModal={this.openEditModal}
                    toggleTask={this.toggleTask}
                />

                {completedCount > 0 && (
                    <p>
                        Công việc hoàn thành: {completedCount}/{tasks.length}
                    </p>
                )}
                {tasks.length > 0 && completedCount === tasks.length && (
                    <p style={{ color: "green", fontWeight: "bold" }}>
                        Hoàn thành công việc 🎉
                    </p>
                )}

                {showEditModal && editingTask && (
                    <div className="modal">
                        <div className="modal-content">
                            <h3>Sửa công việc</h3>
                            <input
                                type="text"
                                value={editingTask.name}
                                onChange={this.handleEditChange}
                            />
                            <button onClick={this.saveEditTask}>Lưu</button>
                            <button onClick={this.closeEditModal}>Hủy</button>
                        </div>
                    </div>
                )}
            </div>
        );
    }
}
