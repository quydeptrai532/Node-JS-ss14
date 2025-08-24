import React, { Component } from 'react'
type state = {
    slogan: string
}
export default class extends Component<object, state> {
    constructor(props: object) {
        super(props)
        this.state = {
            slogan: 'Hoc code de di lam'
        }
    }
    changeSlogan = () => {
        this.setState({
            slogan: "Hoc code de thanh cong"
        })
    }
    render() {
        return (
            <div>
                <button onClick={this.changeSlogan}>Click Me</button>
            </div>
        )
    }
}
