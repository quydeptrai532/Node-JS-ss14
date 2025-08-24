import React, { Component } from 'react'

type State = {
    productId: string
    productName: string
    price: number | string
    quantity: number | string
}

export default class Ex05 extends Component<object, State> {
    constructor(props: object) {
        super(props)
        this.state = {
            productId: '',
            productName: '',
            price: '',
            quantity: ''
        }
    }

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        this.setState({ [name]: value } as unknown as Pick<State, keyof State>)
    }
    handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        const product = {
            id: this.state.productId,
            name: this.state.productName,
            price: Number(this.state.price),
            quantity: Number(this.state.quantity)
        }
        console.log('Product:', product)
    }

    render() {
        return (
            <div>
                <form onSubmit={this.handleSubmit}>
                    <h1>Thêm sản phẩm mới</h1>

                    <label>Mã sản phẩm</label> <br />
                    <input
                        type="text"
                        name="productId"
                        value={this.state.productId}
                        onChange={this.handleChange}
                    /> <br />

                    <label>Tên sản phẩm</label> <br />
                    <input
                        type="text"
                        name="productName"
                        value={this.state.productName}
                        onChange={this.handleChange}
                    /> <br />

                    <label>Giá</label> <br />
                    <input
                        type="number"
                        name="price"
                        value={this.state.price}
                        onChange={this.handleChange}
                    /> <br />

                    <label>Số lượng</label> <br />
                    <input
                        type="number"
                        name="quantity"
                        value={this.state.quantity}
                        onChange={this.handleChange}
                    /> <br /> <br />

                    <button type="submit">Thêm sản phẩm</button>
                </form>
            </div>
        )
    }
}
