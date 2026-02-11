const {Schema,model} = require('mongoose');

const orderSchema =Schema({
    orderId: { type: String, required: true, unique: true },
    customerName: { type: String, required: true },
    productName: { type: String, required: true },
    quantity: { type: Number, required: true },
    price: { type: Number, required: true },
    orderDate: { type: Date, default: Date.now },
    orderStatus: { type: String, enum: ['Pending', 'Processing', 'Delivered'], default: 'Pending' }
});

const Order =model('Order', orderSchema);

module.exports = Order;