import { useEffect, useState } from 'react';
import Sidebar from './Sidebar';
import MetaData from '../Layouts/MetaData';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { useSnackbar } from 'notistack';

const Coupons = () => {
    const [coupons, setCoupons] = useState([]);
    const [loading, setLoading] = useState(true);
    const { enqueueSnackbar } = useSnackbar();

    useEffect(() => {
        fetch('/api/v1/coupons', { credentials: 'include' })
            .then(res => res.json())
            .then(data => {
                if (data.success) setCoupons(data.coupons);
            })
            .catch(() => {})
            .finally(() => setLoading(false));
    }, []);

    const formatDate = (d) => {
        const date = new Date(d);
        return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    };

    const copyCode = (code) => {
        navigator.clipboard.writeText(code);
        enqueueSnackbar(`Code "${code}" copied!`, { variant: 'success' });
    };

    return (
        <>
            <MetaData title="Available Coupons | ShopWave" />
            <main className="w-full mt-16" style={{ background: '#F8FAFC', minHeight: '100vh' }}>
                <div className="flex gap-4 sm:w-11/12 sm:mt-4 m-auto pb-8">
                    <Sidebar activeTab="coupons" />

                    <div className="flex-1 bg-white rounded-sm shadow-sm p-6">
                        <h2 className="text-lg font-bold mb-6 text-gray-800 border-b pb-3">Available Coupons</h2>

                        {loading ? (
                            <div className="flex justify-center py-10">
                                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2" style={{ borderColor: '#2874F1' }}></div>
                            </div>
                        ) : coupons.length === 0 ? (
                            <div className="flex flex-col items-center py-16 gap-3 text-gray-400">
                                <LocalOfferIcon style={{ fontSize: 56, color: '#E5E7EB' }} />
                                <p className="font-medium text-gray-500">No coupons available right now</p>
                                <p className="text-sm">Check back later for exciting offers!</p>
                            </div>
                        ) : (
                            <div className="flex flex-col gap-4">
                                {coupons.map(coupon => (
                                    <div key={coupon._id}
                                        className="border rounded-sm p-4 hover:shadow-sm transition-shadow flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4"
                                        style={{ borderColor: '#E5E7EB' }}>
                                        <div className="flex-1">
                                            <h3 className="font-bold text-sm mb-1" style={{ color: '#388e3c' }}>{coupon.title}</h3>
                                            <p className="text-xs text-gray-500 mb-2">{coupon.description}</p>
                                            <button
                                                onClick={() => copyCode(coupon.code)}
                                                className="flex items-center gap-1.5 px-3 py-1 border-2 border-dashed rounded text-xs font-bold hover:bg-green-50 transition-colors"
                                                style={{ borderColor: '#388e3c', color: '#388e3c' }}
                                            >
                                                <LocalOfferIcon style={{ fontSize: 14 }} />
                                                {coupon.code}
                                                <ContentCopyIcon style={{ fontSize: 13, marginLeft: 4 }} />
                                            </button>
                                        </div>
                                        <div className="flex flex-col sm:items-end gap-1.5 flex-shrink-0">
                                            <span className="text-xs font-bold px-2 py-0.5 rounded-full"
                                                style={{ background: '#FFF8E1', color: '#F57F17' }}>
                                                {coupon.discount}% OFF
                                            </span>
                                            <span className="text-xs text-gray-400">Valid till {formatDate(coupon.validTill)}</span>
                                            <a href="#terms" className="text-xs font-bold hover:underline" style={{ color: '#2874F1' }}>View T&C</a>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </>
    );
};

export default Coupons;
