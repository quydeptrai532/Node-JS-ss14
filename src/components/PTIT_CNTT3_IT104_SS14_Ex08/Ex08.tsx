import React, { Component } from "react";

type State = {
    email: string;
    password: string;
};

type User = {
    name: string;
    email: string;
    password: string;
    address: string;
};

export default class Ex08 extends Component<object, State> {
    constructor(props: object) {
        super(props);
        this.state = {
            email: "",
            password: ""
        };
    }

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        this.setState({ [name]: value } as unknown as Pick<State, keyof State>);
    };

    handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const { email, password } = this.state;

        if (!email || !password) {
            alert("Email và Mật khẩu không được để trống!");
            return;
        }

        const users: User[] = JSON.parse(localStorage.getItem("users") || "[]");

        const user = users.find(
            (u) => u.email === email && u.password === password
        );

        if (user) {
            alert("Đăng nhập thành công!");
        } else {
            alert("Đăng nhập thất bại! Sai Email hoặc Mật khẩu.");
        }
    };

    render() {
        return (
            <div>
                <h2>Đăng nhập tài khoản</h2>
                <form onSubmit={this.handleSubmit}>
                    <label>Email</label>
                    <br />
                    <input
                        type="email"
                        name="email"
                        value={this.state.email}
                        onChange={this.handleChange}
                    />
                    <br />

                    <label>Mật khẩu</label>
                    <br />
                    <input
                        type="password"
                        name="password"
                        value={this.state.password}
                        onChange={this.handleChange}
                    />
                    <br />
                    <br />

                    <button type="submit">Đăng nhập</button>
                </form>
            </div>
        );
    }
}
