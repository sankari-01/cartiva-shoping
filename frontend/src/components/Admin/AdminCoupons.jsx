import { useEffect, useState } from 'react';
import { useSnackbar } from 'notistack';
import Dashboard from './Dashboard';
import MetaData from '../Layouts/MetaData';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import CloseIcon from '@mui/icons-material/Close';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const AdminCoupons = () => {
    const { enqueueSnackbar } = useSnackbar();
    const [coupons, setCoupons] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [saving, setSaving] = useState(false);
    const [deleting, setDeleting] = useState(null);

    const [form, setForm] = useState({
        title: '',
        description: '',
        code: '',
        discount: '',
        validTill: ''
    });

    const fetchCoupons = () => {
        setLoading(true);
        fetch('/api/v1/admin/coupons', { credentials: 'include' })
            .then(res => res.json())
            .then(data => {
                if (data.success) setCoupons(data.coupons);
                else enqueueSnackbar(data.message || 'Failed to load coupons', { variant: 'error' });
            })
            .catch(() => enqueueSnackbar('Server error', { variant: 'error' }))
            .finally(() => setLoading(false));
    };

    useEffect(() => { fetchCoupons(); }, []);

    const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.title || !form.description || !form.code || !form.discount || !form.validTill) {
            enqueueSnackbar('All fields are required', { variant: 'warning' });
            return;
        }
        setSaving(true);
        try {
            const res = await fetch('/api/v1/admin/coupons', {
                method: 'POST',
                credentials: 'include',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...form, code: form.code.toUpperCase() })
            });
            const data = await res.json();
            if (data.success) {
                enqueueSnackbar('Coupon created successfully!', { variant: 'success' });
                setForm({ title: '', description: '', code: '', discount: '', validTill: '' });
                setShowForm(false);
                fetchCoupons();
            } else {
                enqueueSnackbar(data.message || 'Failed to create coupon', { variant: 'error' });
            }
        } catch {
            enqueueSnackbar('Server error', { variant: 'error' });
        }
        setSaving(false);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this coupon?')) return;
        setDeleting(id);
        try {
            const res = await fetch(`/api/v1/admin/coupon/${id}`, {
                method: 'DELETE',
                credentials: 'include'
            });
            const data = await res.json();
            if (data.success) {
                enqueueSnackbar('Coupon deleted', { variant: 'success' });
                fetchCoupons();
            } else {
                enqueueSnackbar(data.message || 'Failed to delete', { variant: 'error' });
            }
        } catch {
            enqueueSnackbar('Server error', { variant: 'error' });
        }
        setDeleting(null);
    };

    const formatDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    const isExpired = (d) => new Date(d) < new Date();

    return (
        <>
            <MetaData title="Manage Coupons | Admin" />

            <Dashboard activeTab={7}>

                {/* Page Header */}
                <div className="flex items-center justify-between">
                    <h1 className="text-lg font-medium uppercase">Coupons</h1>
                    <button
                        onClick={() => setShowForm(!showForm)}
                        className="flex items-center gap-2 py-2 px-4 rounded shadow font-medium text-white transition-all"
                        style={{ background: showForm ? '#6B7280' : '#2874F1' }}
                    >
                        {showForm
                            ? <><CloseIcon sx={{ fontSize: 18 }} /> Cancel</>
                            : <><AddCircleOutlineIcon sx={{ fontSize: 18 }} /> Add Coupon</>
                        }
                    </button>
                </div>

                {/* Add Coupon Form */}
                {showForm && (
                    <div className="bg-white rounded-xl shadow-lg p-6 border-l-4" style={{ borderColor: '#2874F1' }}>
                        <h2 className="font-bold text-base mb-5 text-gray-800">Create New Coupon</h2>
                        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                            <div className="flex flex-col gap-1 sm:col-span-2">
                                <label className="text-xs font-semibold uppercase tracking-wide text-gray-500">Coupon Title *</label>
                                <input name="title" value={form.title} onChange={handleChange} required
                                    placeholder="e.g. Additional 10% OFF on Electronics"
                                    className="border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-500"
                                    style={{ borderColor: '#E5E7EB' }} />
                            </div>

                            <div className="flex flex-col gap-1 sm:col-span-2">
                                <label className="text-xs font-semibold uppercase tracking-wide text-gray-500">Description / Terms *</label>
                                <textarea name="description" value={form.description} onChange={handleChange} required rows={2}
                                    placeholder="e.g. Get 10% OFF on all electronics above ₹1000"
                                    className="border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-500 resize-none"
                                    style={{ borderColor: '#E5E7EB' }} />
                            </div>

                            <div className="flex flex-col gap-1">
                                <label className="text-xs font-semibold uppercase tracking-wide text-gray-500">Coupon Code *</label>
                                <input name="code" value={form.code}
                                    onChange={e => setForm({ ...form, code: e.target.value.toUpperCase() })}
                                    required placeholder="e.g. SAVE10"
                                    className="border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-500 font-mono tracking-widest uppercase"
                                    style={{ borderColor: '#E5E7EB' }} />
                            </div>

                            <div className="flex flex-col gap-1">
                                <label className="text-xs font-semibold uppercase tracking-wide text-gray-500">Discount % *</label>
                                <input name="discount" value={form.discount} onChange={handleChange}
                                    required type="number" min="1" max="100"
                                    placeholder="e.g. 10"
                                    className="border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-500"
                                    style={{ borderColor: '#E5E7EB' }} />
                            </div>

                            <div className="flex flex-col gap-1">
                                <label className="text-xs font-semibold uppercase tracking-wide text-gray-500">Valid Till *</label>
                                <input name="validTill" value={form.validTill} onChange={handleChange}
                                    required type="date"
                                    min={new Date().toISOString().split('T')[0]}
                                    className="border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-500 bg-white"
                                    style={{ borderColor: '#E5E7EB' }} />
                            </div>

                            <div className="sm:col-span-2 flex gap-3 pt-2">
                                <button type="submit" disabled={saving}
                                    className="px-6 py-2.5 rounded-lg text-white text-sm font-semibold disabled:opacity-60 shadow hover:shadow-md transition-all"
                                    style={{ background: '#2874F1' }}>
                                    {saving ? 'Creating...' : 'Create Coupon'}
                                </button>
                                <button type="button" onClick={() => setShowForm(false)}
                                    className="px-6 py-2.5 rounded-lg text-sm font-medium border hover:bg-gray-50 transition-all"
                                    style={{ borderColor: '#E5E7EB', color: '#4B5563' }}>
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {/* Coupons List */}
                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                    <div className="px-6 py-4 border-b flex items-center justify-between" style={{ borderColor: '#F0F0F0' }}>
                        <div className="flex items-center gap-2">
                            <LocalOfferIcon style={{ fontSize: 18, color: '#2874F1' }} />
                            <h2 className="font-semibold text-gray-800">All Coupons</h2>
                        </div>
                        <span className="text-sm text-gray-500">{coupons.length} coupon{coupons.length !== 1 ? 's' : ''}</span>
                    </div>

                    {loading ? (
                        <div className="flex justify-center py-12">
                            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2" style={{ borderColor: '#2874F1' }}></div>
                        </div>
                    ) : coupons.length === 0 ? (
                        <div className="flex flex-col items-center py-16 gap-3">
                            <LocalOfferIcon style={{ fontSize: 56, color: '#E5E7EB' }} />
                            <p className="font-medium text-gray-500">No coupons created yet</p>
                            <p className="text-sm text-gray-400">Click "Add Coupon" to create your first coupon</p>
                        </div>
                    ) : (
                        <div className="divide-y" style={{ borderColor: '#F5F5F5' }}>
                            {coupons.map(coupon => (
                                <div key={coupon._id}
                                    className="px-6 py-4 flex flex-col sm:flex-row sm:items-center gap-4 hover:bg-gray-50 transition-colors">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                                            <h3 className="font-semibold text-sm text-gray-800">{coupon.title}</h3>
                                            {isExpired(coupon.validTill) ? (
                                                <span className="text-xs px-2 py-0.5 rounded-full font-semibold"
                                                    style={{ background: '#FEE2E2', color: '#B91C1C' }}>
                                                    Expired
                                                </span>
                                            ) : (
                                                <span className="text-xs px-2 py-0.5 rounded-full font-semibold flex items-center gap-1"
                                                    style={{ background: '#D1FAE5', color: '#065F46' }}>
                                                    <CheckCircleIcon style={{ fontSize: 11 }} /> Active
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-xs text-gray-500 mb-2">{coupon.description}</p>
                                        <div className="flex items-center gap-3 flex-wrap">
                                            <span className="px-3 py-1 rounded border-2 border-dashed font-mono text-xs font-bold tracking-widest"
                                                style={{ borderColor: '#388e3c', color: '#388e3c', background: '#F0FDF4' }}>
                                                {coupon.code}
                                            </span>
                                            <span className="text-xs font-bold px-2 py-0.5 rounded-full"
                                                style={{ background: '#FFF8E1', color: '#F57F17' }}>
                                                {coupon.discount}% OFF
                                            </span>
                                            <span className="text-xs text-gray-400">Valid till {formatDate(coupon.validTill)}</span>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => handleDelete(coupon._id)}
                                        disabled={deleting === coupon._id}
                                        className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg border text-xs font-semibold hover:bg-red-50 disabled:opacity-50 flex-shrink-0 transition-all"
                                        style={{ borderColor: '#FCA5A5', color: '#DC2626' }}>
                                        <DeleteOutlineIcon style={{ fontSize: 16 }} />
                                        {deleting === coupon._id ? 'Deleting...' : 'Delete'}
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

            </Dashboard>
        </>
    );
};

export default AdminCoupons;
