import React, { Component } from "react";

type State = {
    gender: string;
};

export default class GenderForm extends Component<object, State> {
    constructor(props: object) {
        super(props);
        this.state = {
            gender: ""
        };
    }

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({ gender: e.target.value });
    };

    handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (this.state.gender) {
            console.log("Giới tính đã chọn:", this.state.gender);
            alert("Giới tính đã chọn: " + this.state.gender);
        } else {
            alert("Vui lòng chọn giới tính!");
        }
    };

    render() {
        return (
            <div>
                <form onSubmit={this.handleSubmit}>
                    <h2>Chọn giới tính</h2>

                    <label>
                        <input
                            type="radio"
                            name="gender"
                            value="Nam"
                            checked={this.state.gender === "Nam"}
                            onChange={this.handleChange}
                        />
                        Nam
                    </label>
                    <br />

                    <label>
                        <input
                            type="radio"
                            name="gender"
                            value="Nữ"
                            checked={this.state.gender === "Nữ"}
                            onChange={this.handleChange}
                        />
                        Nữ
                    </label>
                    <br />

                    <label>
                        <input
                            type="radio"
                            name="gender"
                            value="Khác"
                            checked={this.state.gender === "Khác"}
                            onChange={this.handleChange}
                        />
                        Khác
                    </label>
                    <br />

                    <button type="submit">Gửi</button>
                </form>
            </div>
        );
    }
}
