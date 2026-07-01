import { useState } from 'react';
import Sidebar from './Sidebar';
import { useSnackbar } from 'notistack';
import MetaData from '../Layouts/MetaData';

const GiftCards = () => {
    const { enqueueSnackbar } = useSnackbar();
    const [email, setEmail] = useState('');
    const [name, setName] = useState('');
    const [value, setValue] = useState('Select');
    const [count, setCount] = useState(1);
    const [gifter, setGifter] = useState('');
    const [message, setMessage] = useState('');
    const [activeTab, setActiveTab] = useState('personal');

    const handleBuy = (e) => {
        e.preventDefault();
        if (!email || !name || value === 'Select') {
            enqueueSnackbar('Please fill out all required fields', { variant: 'warning' });
            return;
        }
        enqueueSnackbar(`Gift Card worth ₹${Number(value) * count} ordered successfully!`, { variant: 'success' });
    };

    return (
        <>
            <MetaData title="Flipkart Gift Card Store | ShopWave" />
            <main className="w-full mt-16" style={{ background: '#F8FAFC', minHeight: '100vh' }}>
                <div className="flex gap-4 sm:w-11/12 sm:mt-4 m-auto pb-8">
                    <Sidebar activeTab="giftcards" />
                    
                    <div className="flex-1 flex flex-col gap-4">
                        {/* Upper Section */}
                        <div className="bg-white rounded-sm shadow-sm p-4 flex justify-between items-center">
                            <span className="font-bold text-gray-800">Flipkart Gift Card</span>
                            <div className="flex gap-6 text-sm text-blue-600 font-semibold">
                                <a href="#buy" className="hover:underline">Buy a Gift Card</a>
                                <a href="#check" className="hover:underline">Check Gift Card Balance</a>
                            </div>
                        </div>

                        {/* Gift Card Creation Section */}
                        <div className="bg-white rounded-sm shadow-sm p-6">
                            <div className="border-b pb-3 mb-6 flex justify-between items-center">
                                <h2 className="text-base font-bold text-gray-800">Buy a Flipkart Gift Card</h2>
                                <span className="text-xs text-gray-400">Issued by <strong className="text-gray-600">kwiksilver</strong></span>
                            </div>

                            <div className="flex border-b mb-6">
                                <button 
                                    className={`pb-2 px-4 text-sm font-bold tracking-wider ${activeTab === 'personal' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500'}`}
                                    onClick={() => setActiveTab('personal')}
                                >
                                    PERSONAL GIFT CARDS
                                </button>
                                <button 
                                    className={`pb-2 px-4 text-sm font-bold tracking-wider ${activeTab === 'corporate' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500'}`}
                                    onClick={() => setActiveTab('corporate')}
                                >
                                    CORPORATE REQUIREMENTS
                                </button>
                            </div>

                            <div className="flex flex-col lg:flex-row gap-8">
                                {/* Form */}
                                <form onSubmit={handleBuy} className="flex-1 flex flex-col gap-4 max-w-xl">
                                    <div className="flex flex-col gap-1">
                                        <input 
                                            type="email" 
                                            placeholder="Receiver's Email ID *" 
                                            required
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="border rounded px-4 py-3 text-sm focus:outline-none focus:border-blue-500 w-full"
                                            style={{ borderColor: '#E5E7EB' }}
                                        />
                                    </div>

                                    <div className="flex flex-col gap-1">
                                        <input 
                                            type="text" 
                                            placeholder="Receiver's Name *" 
                                            required
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            className="border rounded px-4 py-3 text-sm focus:outline-none focus:border-blue-500 w-full"
                                            style={{ borderColor: '#E5E7EB' }}
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="flex flex-col gap-1">
                                            <select 
                                                value={value}
                                                onChange={(e) => setValue(e.target.value)}
                                                className="border rounded px-4 py-3 text-sm focus:outline-none focus:border-blue-500 bg-white"
                                                style={{ borderColor: '#E5E7EB' }}
                                            >
                                                <option value="Select">Select Card Value *</option>
                                                <option value="500">₹500</option>
                                                <option value="1000">₹1,000</option>
                                                <option value="2000">₹2,000</option>
                                                <option value="5000">₹5,000</option>
                                                <option value="10000">₹10,000</option>
                                            </select>
                                        </div>

                                        <div className="flex flex-col gap-1">
                                            <input 
                                                type="number" 
                                                min="1" 
                                                max="10"
                                                placeholder="No of Cards"
                                                value={count}
                                                onChange={(e) => setCount(Math.max(1, parseInt(e.target.value) || 1))}
                                                className="border rounded px-4 py-3 text-sm focus:outline-none focus:border-blue-500"
                                                style={{ borderColor: '#E5E7EB' }}
                                            />
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-1">
                                        <input 
                                            type="text" 
                                            placeholder="Gifter's Name (Optional)" 
                                            value={gifter}
                                            onChange={(e) => setGifter(e.target.value)}
                                            className="border rounded px-4 py-3 text-sm focus:outline-none focus:border-blue-500 w-full"
                                            style={{ borderColor: '#E5E7EB' }}
                                        />
                                    </div>

                                    <div className="flex flex-col gap-1">
                                        <textarea 
                                            maxLength={100}
                                            placeholder="Write a message (Optional, 100 characters)" 
                                            value={message}
                                            onChange={(e) => setMessage(e.target.value)}
                                            rows={3}
                                            className="border rounded px-4 py-3 text-sm focus:outline-none focus:border-blue-500 w-full resize-none"
                                            style={{ borderColor: '#E5E7EB' }}
                                        />
                                    </div>

                                    <button 
                                        type="submit" 
                                        className="py-3 px-6 rounded font-bold text-white text-sm tracking-wide shadow transition-all hover:bg-orange-600 uppercase w-60"
                                        style={{ background: '#FB641B' }}
                                    >
                                        BUY GIFT CARD FOR ₹{value !== 'Select' ? Number(value) * count : 0}
                                    </button>
                                </form>

                                {/* Preview Card */}
                                <div className="flex-1 flex justify-center items-start">
                                    <div className="relative w-80 h-48 rounded-xl shadow-lg text-white p-6 flex flex-col justify-between overflow-hidden"
                                        style={{ background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)' }}>
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <p className="text-xs opacity-75">Gift Card Value</p>
                                                <p className="text-3xl font-extrabold mt-1">₹{value !== 'Select' ? Number(value) : '0'}</p>
                                            </div>
                                            <span className="font-bold tracking-wider italic text-sm text-yellow-400">ShopWave</span>
                                        </div>
                                        <div className="text-xs opacity-80 flex flex-col gap-1">
                                            <p>Gift Card Store</p>
                                            <p className="tracking-widest">•••• •••• •••• ••••</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
};

export default GiftCards;
