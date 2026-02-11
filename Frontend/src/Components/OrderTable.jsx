const OrderTable = ({ orders }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 overflow-x-auto">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Orders
      </h2>

      <table className="min-w-[900px] w-full border-collapse">
        <thead>
          <tr className="bg-gray-100 text-gray-600 text-sm uppercase tracking-wide">
            <th className="px-4 py-3 text-left">Order ID</th>
            <th className="px-4 py-3 text-left">Customer</th>
            <th className="px-4 py-3 text-left">Product</th>
            <th className="px-4 py-3 text-left">Qty</th>
            <th className="px-4 py-3 text-left">Price</th>
            <th className="px-4 py-3 text-left">Date</th>
            <th className="px-4 py-3 text-left">Status</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-200">
          {orders.length === 0 ? (
            <tr>
              <td
                colSpan="7"
                className="text-center py-10 text-gray-400"
              >
                No orders found
              </td>
            </tr>
          ) : (
            orders.map((order) => (
              <tr
                key={order._id}
                className="hover:bg-gray-50 transition"
              >
                <td className="px-4 py-3 text-sm text-gray-700">
                  {order._id}
                </td>
                <td className="px-4 py-3 text-sm font-medium text-gray-800">
                  {order.customerName}
                </td>
                <td className="px-4 py-3 text-sm text-gray-700">
                  {order.productName}
                </td>
                <td className="px-4 py-3 text-sm text-gray-700">
                  {order.quantity}
                </td>
                <td className="px-4 py-3 text-sm text-gray-700">
                  ₹{order.price}
                </td>
                <td className="px-4 py-3 text-sm text-gray-700">
                  {new Date(order.orderDate).toLocaleDateString()}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold
                      ${
                        order.orderStatus === "Pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : order.orderStatus === "Completed"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                  >
                    {order.orderStatus}
                  </span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default OrderTable;
