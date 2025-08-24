import React, { Component } from "react";

type Props = {
    addTask: (name: string) => void;
};

type State = {
    taskName: string;
};

export default class TodoForm extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = { taskName: "" };
    }

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({ taskName: e.target.value });
    };

    handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        this.props.addTask(this.state.taskName);
        this.setState({ taskName: "" });
    };

    render() {
        return (
            <form onSubmit={this.handleSubmit}>
                <input
                    type="text"
                    placeholder="Nhập tên công việc..."
                    value={this.state.taskName}
                    onChange={this.handleChange}
                />
                <button type="submit">Thêm</button>
            </form>
        );
    }
}
