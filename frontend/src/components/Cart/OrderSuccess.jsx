import { Link, useLocation } from 'react-router-dom';
import MetaData from '../Layouts/MetaData';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import ShieldIcon from '@mui/icons-material/Shield';

const OrderSuccess = ({ success }) => {
    const location = useLocation();
    
    // Retrieve order details passed through router state, fallback to basic mock if direct navigation
    const orderData = location.state?.orderDetails?.order || {
        _id: "NC" + Math.floor(10000000 + Math.random() * 90000000),
        orderItems: [
            {
                name: "Product Order Confirmed",
                image: "https://via.placeholder.com/150",
                price: 0,
                quantity: 1,
                seller: "NCartiva Store"
            }
        ],
        paymentInfo: {
            status: "Cash On Delivery"
        },
        totalPrice: 0,
        createdAt: new Date().toISOString()
    };

    // Calculate delivery date (5 days from order creation)
    const orderDate = new Date(orderData.createdAt);
    const deliveryDate = new Date(orderDate.getTime() + 5 * 24 * 60 * 60 * 1000);
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const formattedDeliveryDate = `${deliveryDate.getDate()} ${months[deliveryDate.getMonth()]} ${deliveryDate.getFullYear()}`;

    return (
        <>
            <MetaData title="Order Placed Successfully! | NCartiva" />

            <main className="w-full mt-24 mb-10 px-4">
                <div className="max-w-2xl mx-auto flex flex-col items-center">
                    
                    {/* Animated Green Checkmark Header */}
                    <div className="flex flex-col items-center gap-3 text-center mb-6">
                        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center border-4 border-green-500 shadow-md animate-bounce">
                            <CheckCircleIcon sx={{ fontSize: "56px" }} className="text-green-500" />
                        </div>
                        <h1 className="text-3xl font-extrabold text-green-600 tracking-tight">Order Placed Successfully!</h1>
                        <p className="text-sm text-gray-500 font-medium">Thank you for shopping with NCartiva.<br />Your order has been confirmed.</p>
                    </div>

                    {/* Order ID Banner */}
                    <div className="bg-gray-50 border border-gray-100 rounded-lg px-6 py-2.5 flex items-center justify-center gap-2 mb-6">
                        <span className="text-sm text-gray-500 font-semibold">Order ID:</span>
                        <span className="text-sm text-green-600 font-bold font-mono">{orderData._id}</span>
                    </div>

                    {/* Delivery Date Notification Card */}
                    <div className="w-full bg-white border border-gray-100 rounded-xl p-4 flex items-center gap-4 mb-6 shadow-sm">
                        <div className="w-12 h-12 bg-green-50 text-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <CalendarMonthIcon sx={{ fontSize: "24px" }} />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Estimated Delivery</p>
                            <p className="text-lg font-bold text-green-600 mt-0.5">{formattedDeliveryDate}</p>
                            <p className="text-[11px] text-gray-400">We'll update you as your order ships.</p>
                        </div>
                    </div>

                    {/* Product Details Order Summary Box */}
                    <div className="w-full bg-white border border-gray-100 rounded-xl shadow-sm mb-6 overflow-hidden">
                        <div className="px-5 py-3 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Order Summary</span>
                            <span className="text-xs font-bold text-gray-400">{orderData.orderItems.length} Item</span>
                        </div>
                        
                        {/* Items list */}
                        <div className="divide-y divide-gray-100">
                            {orderData.orderItems.map((item, idx) => (
                                <div key={idx} className="p-5 flex gap-4 items-start">
                                    <img className="w-16 h-16 object-contain border rounded-md p-1 bg-white" src={item.image} alt={item.name} />
                                    <div className="flex-1">
                                        <h4 className="text-sm font-semibold text-gray-800 line-clamp-2">{item.name}</h4>
                                        <p className="text-xs text-gray-400 mt-1">Seller: {item.seller || "NCartiva Store"}</p>
                                        <div className="flex items-baseline gap-2 mt-2">
                                            <span className="text-sm font-bold text-gray-800">₹{item.price.toLocaleString()}</span>
                                            <span className="text-xs text-green-600 font-semibold">Qty: {item.quantity}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Payment & billing summary breakdown */}
                        <div className="bg-gray-50 p-4 border-t border-gray-100 grid grid-cols-3 gap-2 text-center">
                            <div className="border-r border-gray-200 px-1">
                                <p className="text-[10px] font-bold text-gray-400 uppercase">Payment Method</p>
                                <p className="text-xs font-bold text-gray-700 mt-1 truncate">{orderData.paymentInfo?.status === "Cash On Delivery" ? "COD" : "Online"}</p>
                            </div>
                            <div className="border-r border-gray-200 px-1">
                                <p className="text-[10px] font-bold text-gray-400 uppercase">Payment Status</p>
                                <p className="text-xs font-bold text-gray-700 mt-1 truncate">{orderData.paymentInfo?.status === "Cash On Delivery" ? "Pending" : "Paid"}</p>
                            </div>
                            <div className="px-1">
                                <p className="text-[10px] font-bold text-gray-400 uppercase">Total Paid</p>
                                <p className="text-xs font-bold text-green-600 mt-1 truncate">₹{orderData.totalPrice.toLocaleString()}</p>
                            </div>
                        </div>
                    </div>

                    {/* Action buttons */}
                    <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                        <Link to="/" className="w-full py-3 border border-blue-600 text-blue-600 hover:bg-blue-50 text-center font-bold text-xs uppercase rounded-lg shadow-sm transition-all">
                            Continue Shopping
                        </Link>
                        <Link to={`/order/${orderData._id}`} className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white text-center font-bold text-xs uppercase rounded-lg shadow-sm transition-all">
                            Track Order
                        </Link>
                        <Link to="/orders" className="w-full py-3 border border-blue-600 text-blue-600 hover:bg-blue-50 text-center font-bold text-xs uppercase rounded-lg shadow-sm transition-all">
                            View My Orders
                        </Link>
                    </div>

                    {/* Email confirmation note footer */}
                    <div className="w-full bg-green-50 border border-green-100 rounded-lg p-3 flex items-center justify-center gap-2 text-green-800 text-xs font-medium">
                        <ShieldIcon sx={{ fontSize: "16px" }} className="text-green-600" />
                        <span>You will receive an order confirmation email and SMS shortly.</span>
                    </div>

                </div>
            </main>
        </>
    );
};

export default OrderSuccess;
