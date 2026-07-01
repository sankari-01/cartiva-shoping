import { useState } from 'react';
import Sidebar from './Sidebar';
import { useSnackbar } from 'notistack';
import MetaData from '../Layouts/MetaData';

const PanCard = () => {
    const { enqueueSnackbar } = useSnackbar();
    const [panNumber, setPanNumber] = useState('');
    const [fullName, setFullName] = useState('');
    const [file, setFile] = useState(null);
    const [declared, setDeclared] = useState(false);

    const handleUpload = (e) => {
        e.preventDefault();
        if (!panNumber || !fullName || !file || !declared) {
            enqueueSnackbar('Please fill all fields and accept the declaration', { variant: 'warning' });
            return;
        }
        enqueueSnackbar('PAN details submitted successfully for verification!', { variant: 'success' });
    };

    return (
        <>
            <MetaData title="PAN Card Information | ShopWave" />
            <main className="w-full mt-16" style={{ background: '#F8FAFC', minHeight: '100vh' }}>
                <div className="flex gap-4 sm:w-11/12 sm:mt-4 m-auto pb-8">
                    <Sidebar activeTab="pan" />
                    
                    <div className="flex-1 bg-white rounded-sm shadow-sm p-6" style={{ minHeight: '400px' }}>
                        <h2 className="text-lg font-bold mb-6 text-gray-800">PAN Card Information</h2>
                        
                        <form onSubmit={handleUpload} className="max-w-xl flex flex-col gap-5">
                            <div className="flex flex-col gap-1.5">
                                <input 
                                    type="text" 
                                    placeholder="PAN Card Number" 
                                    value={panNumber} 
                                    onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
                                    maxLength={10}
                                    className="border rounded px-4 py-3 text-sm focus:outline-none focus:border-blue-500 w-full"
                                    style={{ borderColor: '#E5E7EB' }}
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <input 
                                    type="text" 
                                    placeholder="Full Name" 
                                    value={fullName} 
                                    onChange={(e) => setFullName(e.target.value)}
                                    className="border rounded px-4 py-3 text-sm focus:outline-none focus:border-blue-500 w-full"
                                    style={{ borderColor: '#E5E7EB' }}
                                />
                            </div>

                            <div className="border rounded p-4 bg-gray-50 flex flex-col gap-2" style={{ borderColor: '#E5E7EB' }}>
                                <p className="text-xs text-gray-500">Upload PAN Card (Only JPEG file is allowed)</p>
                                <input 
                                    type="file" 
                                    accept=".jpg,.jpeg"
                                    onChange={(e) => setFile(e.target.files[0])}
                                    className="text-sm"
                                />
                            </div>

                            <div className="flex items-start gap-3 mt-2">
                                <input 
                                    type="checkbox" 
                                    id="declare" 
                                    checked={declared}
                                    onChange={(e) => setDeclared(e.target.checked)}
                                    className="mt-1 accent-blue-600 cursor-pointer"
                                />
                                <label htmlFor="declare" className="text-xs text-gray-500 leading-relaxed cursor-pointer select-none">
                                    I do hereby declare that PAN furnished/stated above is correct and belongs to me, registered as an account holder with www.shopwave.com. I further declare that I shall solely be held responsible for the consequences, in case of any false PAN declaration.
                                </label>
                            </div>

                            <button 
                                type="submit" 
                                className="w-32 py-2.5 mt-4 rounded font-bold text-white text-sm tracking-wide shadow transition-all hover:bg-blue-700 uppercase"
                                style={{ background: '#2563EB' }}
                            >
                                Upload
                            </button>
                        </form>

                        <div className="mt-8">
                            <a href="#terms" className="text-sm font-semibold text-blue-600 hover:underline">
                                Read Terms & Conditions of PAN Card Information
                            </a>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
};

export default PanCard;
