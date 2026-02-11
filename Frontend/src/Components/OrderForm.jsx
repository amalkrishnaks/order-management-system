const OrderForm = ({ createOrder }) => {

    
  return (
    <div>
         <h2>Create New Order</h2>
            <form>
                <input type="text" name="customerName" placeholder="Customer Name" required />
                <input type="text" name="productName" placeholder="Product Name" required />
                <input type="number" name="quantity" placeholder="Quantity" required />
                <input type="number" name="price" placeholder="Price" required step="0.01" />
                <button  type="submit">Create Order</button>
            </form>

    </div>
  )
}
export default OrderForm;