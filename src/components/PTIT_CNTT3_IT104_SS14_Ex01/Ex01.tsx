import React, { Component } from "react";

type State = {
  userName: string;
};

class Exercise01 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      userName: "Quydz",
    };
    console.log("👉 constructor: Khởi tạo state");
  }


  componentDidMount() {
    console.log("👉 componentDidMount: Component đã mount với userName:", this.state.userName);
  }


  componentDidUpdate(prevProps: object, prevState: State) {
    if (prevState.userName !== this.state.userName) {
      console.log("👉 componentDidUpdate: userName thay đổi từ", prevState.userName, "sang", this.state.userName);
    }
  }


  componentWillUnmount() {
    console.log("👉 componentWillUnmount: Component sắp bị unmount");
  }

  changeName = () => {
    this.setState({ userName: "Nguyễn Văn A" });
  };

  render() {
    return (
      <div>
        <h1>Xin chào, {this.state.userName}!</h1>
        <button onClick={this.changeName}>Đổi tên</button>
      </div>
    );
  }
}

export default Exercise01;
