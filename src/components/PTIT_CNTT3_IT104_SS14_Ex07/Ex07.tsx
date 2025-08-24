import React, { Component } from "react";

type State = {
    name: string;
    email: string;
    password: string;
    address: string;
};

type User = {
    name: string;
    email: string;
    password: string;
    address: string;
};

export default class Ex07 extends Component<object, State> {
    nameInputRef = React.createRef<HTMLInputElement>();

    constructor(props: object) {
        super(props);
        this.state = {
            name: "",
            email: "",
            password: "",
            address: ""
        };
    }

    componentDidMount() {
        this.nameInputRef.current?.focus();
    }

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        this.setState({ [name]: value } as unknown as Pick<State, keyof State>);
    };

    handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const { name, email, password, address } = this.state;

        if (!name || !email || !password) {
            alert("Tên sinh viên, Email và Mật khẩu không được để trống!");
            return;
        }

        const users: User[] = JSON.parse(localStorage.getItem("users") || "[]");
        const isEmailExist = users.some((u) => u.email === email);

        if (isEmailExist) {
            alert("Email đã tồn tại!");
            return;
        }

        const newUser: User = { name, email, password, address };
        users.push(newUser);
        localStorage.setItem("users", JSON.stringify(users));

        this.setState({
            name: "",
            email: "",
            password: "",
            address: ""
        });

        alert("Đăng ký tài khoản thành công!");
        this.nameInputRef.current?.focus();
    };

    render() {
        return (
            <div>
                <h2>Đăng ký tài khoản</h2>
                <form onSubmit={this.handleSubmit}>
                    <label>Tên sinh viên</label>
                    <br />
                    <input
                        type="text"
                        name="name"
                        ref={this.nameInputRef}
                        value={this.state.name}
                        onChange={this.handleChange}
                    />
                    <br />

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

                    <label>Địa chỉ</label>
                    <br />
                    <input
                        type="text"
                        name="address"
                        value={this.state.address}
                        onChange={this.handleChange}
                    />
                    <br />
                    <br />

                    <button type="submit">Đăng ký</button>
                </form>
            </div>
        );
    }
}
