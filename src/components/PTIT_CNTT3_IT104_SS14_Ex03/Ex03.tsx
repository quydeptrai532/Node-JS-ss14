import React, { Component } from "react";
type state = {
  message: string
}
class StateExample extends Component<object, state> {
  constructor(props: object) {
    super(props);

    this.state = {
      message: "Trước khi click",
    };
  }


  handleClick = () => {
    this.setState({
      message: "Sau khi click",
    });
  };

  render() {
    return (
      <div>
        <h2>{this.state.message}</h2>
        <button onClick={this.handleClick}>Click để thay đổi</button>
      </div>
    );
  }
}

export default StateExample;
