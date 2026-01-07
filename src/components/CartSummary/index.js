import './index.css'
import CartContext from '../../context/CartContext'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value
      const totalItems = cartList.length
      const totalCost = () => {
        const total = cartList.map(
          eachItem => eachItem.price * eachItem.quantity,
        )
        const sum = total.reduce(
          (accumulator, curValue) => accumulator + curValue,
        )
        return sum
      }
      return (
        <div className="cartSummaryContainer">
          <h1 className="CartSummaryHeading">
            Order Total: <span className="spanElement">Rs {totalCost()}/-</span>
          </h1>
          <p className="CartSummaryPara">{totalItems} Items in cart</p>
          <button type="button" className="CartSummaryButton">
            Checkout
          </button>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary
