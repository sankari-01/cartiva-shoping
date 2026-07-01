import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import CircleIcon from '@mui/icons-material/Circle';
import StarIcon from '@mui/icons-material/Star';
import { Link } from 'react-router-dom';
import { formatDate } from '../../utils/functions';

const OrderItem = (props) => {

    const { orderId, name, image, price, quantity, createdAt, deliveredAt, orderStatus } = props;

    return (
        <Link to={`/order_details/${orderId}`} className="flex p-5 items-start bg-white border rounded gap-4 hover:shadow-lg transition-shadow">
            {/* <!-- image container --> */}
            <div className="w-20 h-20 flex-shrink-0">
                <img draggable="false" className="h-full w-full object-contain" src={image} alt={name} />
            </div>
            {/* <!-- image container --> */}

            {/* <!-- order desc container --> */}
            <div className="flex flex-col sm:flex-row justify-between w-full gap-2">

                <div className="flex flex-col gap-1 overflow-hidden sm:w-2/3">
                    {/* Status header shown exactly like Flipkart */}
                    <div className="flex flex-col gap-1 mb-1">
                        <p className="text-sm font-semibold flex items-center gap-1.5">
                            {orderStatus === "Shipped" ? (
                                <>
                                    <CircleIcon sx={{ fontSize: "10px" }} className="text-primary-orange" />
                                    <span>Shipped</span>
                                </>
                            ) : orderStatus === "Delivered" ? (
                                <>
                                    <CircleIcon sx={{ fontSize: "10px" }} className="text-primary-green" />
                                    <span>Delivered on {formatDate(deliveredAt)}</span>
                                </>
                            ) : (
                                <>
                                    <RadioButtonUncheckedIcon sx={{ fontSize: "10px" }} className="text-primary-green" />
                                    <span>Ordered on {formatDate(createdAt)}</span>
                                </>
                            )}
                        </p>
                    </div>

                    <p className="text-sm text-gray-800 hover:text-primary-blue font-medium transition-colors">
                        {name.length > 80 ? `${name.substring(0, 80)}...` : name}
                    </p>
                    
                    {/* Rate product star rating component */}
                    <div className="flex items-center gap-1 mt-1 text-gray-300">
                        {[1, 2, 3, 4, 5].map((s) => (
                            <StarIcon key={s} sx={{ fontSize: "16px" }} className="cursor-pointer hover:text-yellow-400" />
                        ))}
                        <span className="text-xs text-gray-400 ml-1">Rate this product now</span>
                    </div>

                    <p className="text-xs text-gray-500 mt-2">Quantity: {quantity}</p>
                    <p className="text-xs text-gray-500 font-semibold">Total: ₹{(quantity * price).toLocaleString()}</p>
                </div>

                <div className="flex flex-col items-start sm:items-end gap-1">
                    <p className="text-base font-bold text-gray-800">₹{price.toLocaleString()}</p>
                    <span className="text-[11px] bg-blue-50 text-primary-blue px-2 py-0.5 rounded-full font-medium">Active Order</span>
                </div>

            </div>
            {/* <!-- order desc container --> */}

        </Link>
    );
};

export default OrderItem;
