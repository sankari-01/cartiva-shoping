import axios from 'axios';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import PriceSidebar from './PriceSidebar';
import Stepper from './Stepper';
import { clearErrors, newOrder } from '../../actions/orderAction';
import { emptyCart } from '../../actions/cartAction';
import { useSnackbar } from 'notistack';
import { useNavigate } from 'react-router-dom';
import { post } from '../../utils/paytmForm';
import Radio from '@mui/material/Radio';
import MetaData from '../Layouts/MetaData';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import LocalAtmIcon from '@mui/icons-material/LocalAtm';
import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';

const Payment = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { enqueueSnackbar } = useSnackbar();

    const [payDisable, setPayDisable] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState('cod');

    const { shippingInfo, cartItems } = useSelector((state) => state.cart);
    const { user } = useSelector((state) => state.user);
    const { error, success } = useSelector((state) => state.newOrder);

    const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const paymentData = {
        amount: Math.round(totalPrice),
        email: user.email,
        phoneNo: shippingInfo.phoneNo,
    };

    const submitHandler = async (e) => {
        if (e) e.preventDefault();
        setPayDisable(true);

        if (paymentMethod === 'cod') {
            const order = {
                shippingInfo,
                orderItems: cartItems,
                paymentInfo: {
                    id: "COD_" + Date.now(),
                    status: "Cash On Delivery",
                },
                totalPrice,
            };

            dispatch(newOrder(order));
        } else {
            // Paytm flow
            try {
                const config = {
                    headers: {
                        "Content-Type": "application/json",
                    },
                };

                const { data } = await axios.post(
                    '/api/v1/payment/process',
                    paymentData,
                    config,
                );

                let info = {
                    action: data.action || "https://securegw-stage.paytm.in/order/process",
                    params: data.paytmParams
                }

                post(info);
            } catch (error) {
                setPayDisable(false);
                enqueueSnackbar(error.response?.data?.message || error.message, { variant: "error" });
            }
        }
    };

    useEffect(() => {
        if (error) {
            dispatch(clearErrors());
            enqueueSnackbar(error, { variant: "error" });
            setPayDisable(false);
        }
        if (success) {
            dispatch(emptyCart());
            enqueueSnackbar("Order Placed Successfully via Cash on Delivery!", { variant: "success" });
            navigate("/orders/success", { state: { orderDetails: success } });
        }
    }, [dispatch, error, success, enqueueSnackbar, navigate]);

    return (
        <>
            <MetaData title="Cartiva: Secure Payment | Complete Payment Options" />

            <main className="w-full mt-20">
                <div className="flex flex-col sm:flex-row gap-3.5 w-full sm:w-11/12 mt-0 sm:mt-4 m-auto sm:mb-7">
                    <div className="flex-1">
                        <Stepper activeStep={3}>
                            <div className="w-full bg-white flex flex-col sm:flex-row border border-gray-200 rounded-sm">
                                
                                {/* Left Navigation payment options list */}
                                <div className="w-full sm:w-2/5 border-r border-gray-200">
                                    <div className="p-4 border-b border-gray-100 flex items-center gap-2">
                                        <ArrowBackIosNewIcon sx={{ fontSize: "14px", cursor: "pointer" }} onClick={() => navigate('/order/confirm')} />
                                        <span className="font-bold text-gray-800 text-sm uppercase">Complete Payment</span>
                                    </div>
                                    <div className="flex flex-col">
                                        <div 
                                            onClick={() => setPaymentMethod('upi')}
                                            className={`p-4 border-b border-gray-100 cursor-pointer flex items-center justify-between transition-colors ${paymentMethod === 'upi' ? 'bg-blue-50' : 'hover:bg-gray-50'}`}
                                        >
                                            <div className="flex items-center gap-3">
                                                <AccountBalanceWalletIcon className="text-gray-500" sx={{ fontSize: "20px" }} />
                                                <div>
                                                    <p className="text-sm font-semibold text-gray-800">UPI</p>
                                                    <p className="text-xs text-gray-500">Pay by any UPI app</p>
                                                </div>
                                            </div>
                                            <Radio checked={paymentMethod === 'upi'} size="small" />
                                        </div>

                                        <div 
                                            onClick={() => setPaymentMethod('card')}
                                            className={`p-4 border-b border-gray-100 cursor-pointer flex items-center justify-between transition-colors ${paymentMethod === 'card' ? 'bg-blue-50' : 'hover:bg-gray-50'}`}
                                        >
                                            <div className="flex items-center gap-3">
                                                <CreditCardIcon className="text-gray-500" sx={{ fontSize: "20px" }} />
                                                <div>
                                                    <p className="text-sm font-semibold text-gray-800">Credit / Debit / ATM Card</p>
                                                    <p className="text-xs text-gray-500">Add and secure cards</p>
                                                </div>
                                            </div>
                                            <Radio checked={paymentMethod === 'card'} size="small" />
                                        </div>

                                        <div 
                                            onClick={() => setPaymentMethod('cod')}
                                            className={`p-4 border-b border-gray-100 cursor-pointer flex items-center justify-between transition-colors ${paymentMethod === 'cod' ? 'bg-blue-50' : 'hover:bg-gray-50'}`}
                                        >
                                            <div className="flex items-center gap-3">
                                                <LocalAtmIcon className="text-gray-500" sx={{ fontSize: "20px" }} />
                                                <div>
                                                    <p className="text-sm font-semibold text-gray-800">Cash on Delivery</p>
                                                    <p className="text-xs text-gray-500">Pay cash when product arrives</p>
                                                </div>
                                            </div>
                                            <Radio checked={paymentMethod === 'cod'} size="small" />
                                        </div>

                                        <div 
                                            onClick={() => setPaymentMethod('giftcard')}
                                            className={`p-4 border-b border-gray-100 cursor-pointer flex items-center justify-between transition-colors ${paymentMethod === 'giftcard' ? 'bg-blue-50' : 'hover:bg-gray-50'}`}
                                        >
                                            <div className="flex items-center gap-3">
                                                <CardGiftcardIcon className="text-gray-500" sx={{ fontSize: "20px" }} />
                                                <div>
                                                    <p className="text-sm font-semibold text-gray-800">Have a Flipkart Gift Card?</p>
                                                </div>
                                            </div>
                                            <Radio checked={paymentMethod === 'giftcard'} size="small" />
                                        </div>

                                        <div 
                                            className="p-4 border-b border-gray-100 opacity-60 flex items-center justify-between"
                                        >
                                            <div className="flex items-center gap-3">
                                                <CalendarMonthIcon className="text-gray-400" sx={{ fontSize: "20px" }} />
                                                <div>
                                                    <p className="text-sm font-semibold text-gray-400">EMI</p>
                                                    <p className="text-xs text-gray-400">Unavailable</p>
                                                </div>
                                            </div>
                                            <Radio disabled size="small" />
                                        </div>
                                    </div>
                                </div>

                                {/* Right Content Panel */}
                                <div className="w-full sm:w-3/5 p-6 flex flex-col justify-center items-center bg-gray-50">
                                    {paymentMethod === 'cod' ? (
                                        <div className="flex flex-col items-center gap-4 text-center max-w-sm">
                                            <LocalAtmIcon className="text-primary-blue" sx={{ fontSize: "50px" }} />
                                            <h3 className="font-semibold text-gray-800 text-base">Confirm Cash on Delivery</h3>
                                            <p className="text-xs text-gray-500">Due to handling costs, a nominal fee of ₹0 is charged. You can complete the order instantly now.</p>
                                            <button 
                                                onClick={submitHandler}
                                                disabled={payDisable}
                                                className="w-full bg-primary-yellow hover:bg-opacity-95 text-white font-bold py-3 px-6 rounded-sm shadow-md uppercase text-sm tracking-wider transition-all"
                                            >
                                                {payDisable ? "Placing Order..." : "Place Order"}
                                            </button>
                                        </div>
                                    ) : paymentMethod === 'paytm' || paymentMethod === 'upi' || paymentMethod === 'card' ? (
                                        <div className="flex flex-col items-center gap-4 text-center max-w-sm">
                                            <AccountBalanceWalletIcon className="text-primary-blue" sx={{ fontSize: "50px" }} />
                                            <h3 className="font-semibold text-gray-800 text-base">Pay Online secure gateway</h3>
                                            <p className="text-xs text-gray-500">You will be redirected to the secure gateway partner to complete payment of ₹{totalPrice.toLocaleString()}.</p>
                                            <button 
                                                onClick={submitHandler}
                                                disabled={payDisable}
                                                className="w-full bg-primary-blue hover:bg-opacity-95 text-white font-bold py-3 px-6 rounded-sm shadow-md uppercase text-sm tracking-wider transition-all"
                                            >
                                                {payDisable ? "Processing..." : `Pay ₹${totalPrice.toLocaleString()}`}
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="text-center text-gray-500 text-sm py-8">
                                            Please select a payment option to continue
                                        </div>
                                    )}
                                </div>

                            </div>
                        </Stepper>
                    </div>

                    <PriceSidebar cartItems={cartItems} />
                </div>
            </main>
        </>
    );
};

export default Payment;