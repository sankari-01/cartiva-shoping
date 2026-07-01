import React, { useEffect, useState } from 'react';
import Sidebar from './Sidebar';
import MetaData from '../Layouts/MetaData';
import MinCategory from '../Layouts/MinCategory';
import Loader from '../Layouts/Loader';
import { useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import NotificationImportantIcon from '@mui/icons-material/NotificationImportant';
import DoneAllIcon from '@mui/icons-material/DoneAll';

const MySellings = () => {
    const navigate = useNavigate();
    const { isAuthenticated } = useSelector(state => state.user);

    const [products, setProducts] = useState([]);
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (isAuthenticated === false) {
            navigate("/login");
        }
    }, [isAuthenticated, navigate]);

    const fetchData = async () => {
        try {
            setLoading(true);
            const resProd = await fetch('/api/v1/products/me');
            const dataProd = await resProd.json();
            if (dataProd.success) {
                setProducts(dataProd.products);
            }

            const resNotif = await fetch('/api/v1/notifications');
            const dataNotif = await resNotif.json();
            if (dataNotif.success) {
                setNotifications(dataNotif.notifications);
            }
        } catch (err) {
            console.error("Error fetching sellings data:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (isAuthenticated) {
            fetchData();
        }
    }, [isAuthenticated]);

    const handleMarkAsRead = async (id) => {
        try {
            const response = await fetch(`/api/v1/notification/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            const data = await response.json();
            if (data.success) {
                // Update local state
                setNotifications(prev => prev.map(n => n._id === id ? { ...n, read: true } : n));
            }
        } catch (err) {
            console.error("Failed to mark notification as read:", err);
        }
    };

    return (
        <>
            <MetaData title="My Sellings & Requests" />
            <MinCategory />

            <main className="w-full mt-12 sm:mt-0">
                <div className="flex gap-3.5 sm:w-11/12 sm:mt-4 m-auto mb-7">
                    <Sidebar activeTab="sellings" />

                    <div className="flex-1 shadow bg-white p-6 space-y-8 min-h-[600px]">
                        
                        {/* Section 1: Sell Notifications / Buy Requests */}
                        <div>
                            <h2 className="text-xl font-bold text-gray-800 border-b pb-3 flex items-center gap-2">
                                <NotificationImportantIcon className="text-amber-500" />
                                Buy Requests & Notifications
                            </h2>

                            {loading ? (
                                <Loader />
                            ) : notifications.length === 0 ? (
                                <p className="text-gray-400 text-sm mt-4 font-medium text-center py-8">
                                    No requests received yet for your listed products.
                                </p>
                            ) : (
                                <div className="space-y-3 mt-4">
                                    {notifications.map((notif) => (
                                        <div 
                                            key={notif._id} 
                                            className={`p-4 rounded border transition-colors flex justify-between items-start ${
                                                notif.read ? 'bg-gray-50 border-gray-150' : 'bg-amber-50/40 border-amber-200'
                                            }`}
                                        >
                                            <div className="space-y-1">
                                                <div className="flex items-center gap-2">
                                                    {!notif.read && (
                                                        <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                                                    )}
                                                    <h4 className="font-bold text-sm text-gray-800">{notif.title}</h4>
                                                </div>
                                                <p className="text-xs text-gray-600 font-medium">{notif.message}</p>
                                                <span className="text-[10px] text-gray-400 font-medium block">
                                                    {new Date(notif.createdAt).toLocaleString()}
                                                </span>
                                            </div>

                                            {!notif.read && (
                                                <button 
                                                    onClick={() => handleMarkAsRead(notif._id)}
                                                    className="text-xs font-bold text-primary-blue hover:underline flex items-center gap-1"
                                                    title="Mark as Read"
                                                >
                                                    <DoneAllIcon sx={{ fontSize: "16px" }} />
                                                    Mark as Read
                                                </button>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Section 2: Products Listed by User */}
                        <div>
                            <h2 className="text-xl font-bold text-gray-800 border-b pb-3">My Listed Products</h2>

                            {loading ? (
                                <Loader />
                            ) : products.length === 0 ? (
                                <div className="text-center py-12">
                                    <p className="text-gray-400 text-sm font-medium">You haven't listed any products for sale.</p>
                                    <Link 
                                        to="/sell-product" 
                                        className="mt-4 inline-block bg-[#8BBB7A] hover:bg-opacity-95 text-white font-bold px-6 py-2 rounded text-xs tracking-wide shadow-sm"
                                    >
                                        Sell Product Now
                                    </Link>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                    {products.map((prod) => (
                                        <div key={prod._id} className="flex gap-4 p-4 border border-gray-150 rounded bg-white">
                                            <div className="w-24 h-24 flex-shrink-0 rounded border overflow-hidden bg-gray-50 flex items-center justify-center">
                                                <img 
                                                    src={prod.images[0]?.url || "https://via.placeholder.com/150"} 
                                                    alt={prod.name} 
                                                    className="w-full h-full object-contain" 
                                                />
                                            </div>

                                            <div className="flex-1 min-w-0 space-y-1">
                                                <h4 className="font-bold text-sm text-gray-800 truncate" title={prod.name}>
                                                    {prod.name}
                                                </h4>
                                                <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide">
                                                    {prod.category}
                                                </p>
                                                <div className="flex items-baseline gap-1.5 pt-1">
                                                    <span className="text-base font-black text-gray-900">₹{prod.price.toLocaleString()}</span>
                                                    {prod.cuttedPrice > prod.price && (
                                                        <span className="text-xs text-gray-400 line-through">₹{prod.cuttedPrice.toLocaleString()}</span>
                                                    )}
                                                </div>
                                                <div className="flex items-center justify-between pt-2">
                                                    <span className="text-[10px] bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded font-bold uppercase">
                                                        Stock: {prod.stock}
                                                    </span>
                                                    <Link 
                                                        to={`/product/${prod._id}`} 
                                                        className="text-xs font-bold text-primary-blue hover:underline"
                                                    >
                                                        View Product
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                    </div>
                </div>
            </main>
        </>
    );
};

export default MySellings;
