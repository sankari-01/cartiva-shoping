import { useState, useEffect, useCallback } from 'react';
import { useSnackbar } from 'notistack';
import Sidebar from './Sidebar';
import HomeIcon from '@mui/icons-material/Home';
import WorkIcon from '@mui/icons-material/Work';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CloseIcon from '@mui/icons-material/Close';
import MetaData from '../Layouts/MetaData';

const INDIAN_STATES = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
    'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
    'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
    'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
    'Andaman & Nicobar', 'Chandigarh', 'Delhi', 'Jammu & Kashmir', 'Ladakh',
    'Lakshadweep', 'Puducherry'
];

const emptyForm = {
    name: '', phoneNo: '', pincode: '', locality: '',
    address: '', city: '', state: '', addressType: 'Home', isDefault: false,
};

const ManageAddresses = () => {
    const { enqueueSnackbar } = useSnackbar();

    const [addresses, setAddresses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [form, setForm] = useState(emptyForm);
    const [saving, setSaving] = useState(false);

    const fetchAddresses = useCallback(async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/v1/me/addresses', { credentials: 'include' });
            const data = await res.json();
            if (data.success) setAddresses(data.addresses || []);
        } catch {
            enqueueSnackbar('Failed to load addresses', { variant: 'error' });
        }
        setLoading(false);
    }, [enqueueSnackbar]);

    useEffect(() => { fetchAddresses(); }, [fetchAddresses]);

    const handleChange = e => {
        const { name, value, type, checked } = e.target;
        setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
    };

    const openAdd = () => {
        setForm(emptyForm);
        setEditingId(null);
        setShowForm(true);
    };

    const openEdit = addr => {
        setForm({
            name: addr.name, phoneNo: addr.phoneNo, pincode: addr.pincode,
            locality: addr.locality, address: addr.address, city: addr.city,
            state: addr.state, addressType: addr.addressType, isDefault: addr.isDefault,
        });
        setEditingId(addr._id);
        setShowForm(true);
    };

    const handleSave = async e => {
        e.preventDefault();
        setSaving(true);
        const url = editingId ? `/api/v1/me/address/${editingId}` : '/api/v1/me/addresses';
        const method = editingId ? 'PUT' : 'POST';
        try {
            const res = await fetch(url, {
                method,
                credentials: 'include',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            });
            const data = await res.json();
            if (data.success) {
                setAddresses(data.addresses);
                enqueueSnackbar(editingId ? 'Address updated!' : 'Address saved!', { variant: 'success' });
                setShowForm(false);
            } else {
                enqueueSnackbar(data.message || 'Failed to save address', { variant: 'error' });
            }
        } catch {
            enqueueSnackbar('Server error', { variant: 'error' });
        }
        setSaving(false);
    };

    const handleDelete = async id => {
        if (!window.confirm('Remove this address?')) return;
        try {
            const res = await fetch(`/api/v1/me/address/${id}`, { method: 'DELETE', credentials: 'include' });
            const data = await res.json();
            if (data.success) {
                setAddresses(data.addresses);
                enqueueSnackbar('Address removed', { variant: 'success' });
            }
        } catch {
            enqueueSnackbar('Failed to delete', { variant: 'error' });
        }
    };

    const TypeIcon = ({ type }) => {
        if (type === 'Work') return <WorkIcon fontSize="small" />;
        if (type === 'Other') return <LocationOnIcon fontSize="small" />;
        return <HomeIcon fontSize="small" />;
    };

    return (
        <>
            <MetaData title="Manage Addresses | ShopWave" />
            <main className="w-full mt-16" style={{ background: '#F1F3F6', minHeight: '100vh' }}>
                <div className="flex gap-3.5 sm:w-11/12 sm:mt-4 m-auto pb-7">

                    <Sidebar activeTab="addresses" />

                    <div className="flex-1">
                        {/* Header */}
                        <div className="flex items-center justify-between bg-white rounded-sm shadow px-6 py-4 mb-4">
                            <div>
                                <h1 className="text-lg font-semibold" style={{ color: '#111827' }}>Manage Addresses</h1>
                                <p className="text-sm mt-0.5" style={{ color: '#4B5563' }}>
                                    {addresses.length} saved address{addresses.length !== 1 ? 'es' : ''}
                                </p>
                            </div>
                            {!showForm && (
                                <button
                                    onClick={openAdd}
                                    className="flex items-center gap-2 px-4 py-2 rounded-sm text-white text-sm font-medium transition-all active:scale-95"
                                    style={{ background: '#2874F1' }}
                                >
                                    <AddIcon fontSize="small" /> Add New Address
                                </button>
                            )}
                        </div>

                        {/* Add / Edit Form */}
                        {showForm && (
                            <div className="bg-white rounded-sm shadow p-6 mb-4 border-l-4" style={{ borderColor: '#2874F1' }}>
                                <div className="flex items-center justify-between mb-5">
                                    <h2 className="font-semibold text-base" style={{ color: '#111827' }}>
                                        {editingId ? 'Edit Address' : 'Add New Address'}
                                    </h2>
                                    <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-gray-600 transition-colors">
                                        <CloseIcon />
                                    </button>
                                </div>

                                <form onSubmit={handleSave}>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                                        {/* Name */}
                                        <div className="flex flex-col gap-1">
                                            <label className="text-xs font-medium uppercase tracking-wide" style={{ color: '#4B5563' }}>Full Name *</label>
                                            <input name="name" value={form.name} onChange={handleChange} required
                                                placeholder="Enter full name"
                                                className="border rounded-md px-3 py-2.5 text-sm focus:outline-none focus:ring-2 transition"
                                                style={{ borderColor: '#E5E7EB', '--tw-ring-color': '#2563EB' }}
                                            />
                                        </div>

                                        {/* Phone */}
                                        <div className="flex flex-col gap-1">
                                            <label className="text-xs font-medium uppercase tracking-wide" style={{ color: '#4B5563' }}>Phone Number *</label>
                                            <input name="phoneNo" value={form.phoneNo} onChange={handleChange} required
                                                placeholder="10-digit mobile number" maxLength={10}
                                                className="border rounded-md px-3 py-2.5 text-sm focus:outline-none focus:ring-2 transition"
                                                style={{ borderColor: '#E5E7EB' }}
                                            />
                                        </div>

                                        {/* Pincode */}
                                        <div className="flex flex-col gap-1">
                                            <label className="text-xs font-medium uppercase tracking-wide" style={{ color: '#4B5563' }}>Pincode *</label>
                                            <input name="pincode" value={form.pincode} onChange={handleChange} required
                                                placeholder="6-digit pincode" maxLength={6}
                                                className="border rounded-md px-3 py-2.5 text-sm focus:outline-none focus:ring-2 transition"
                                                style={{ borderColor: '#E5E7EB' }}
                                            />
                                        </div>

                                        {/* Locality */}
                                        <div className="flex flex-col gap-1">
                                            <label className="text-xs font-medium uppercase tracking-wide" style={{ color: '#4B5563' }}>Locality *</label>
                                            <input name="locality" value={form.locality} onChange={handleChange} required
                                                placeholder="Colony / Street / Sector"
                                                className="border rounded-md px-3 py-2.5 text-sm focus:outline-none focus:ring-2 transition"
                                                style={{ borderColor: '#E5E7EB' }}
                                            />
                                        </div>

                                        {/* Address (full row) */}
                                        <div className="flex flex-col gap-1 sm:col-span-2">
                                            <label className="text-xs font-medium uppercase tracking-wide" style={{ color: '#4B5563' }}>Address (House No, Building, Street) *</label>
                                            <textarea name="address" value={form.address} onChange={handleChange} required rows={2}
                                                placeholder="Flat/House No., Building Name, Road"
                                                className="border rounded-md px-3 py-2.5 text-sm focus:outline-none focus:ring-2 transition resize-none"
                                                style={{ borderColor: '#E5E7EB' }}
                                            />
                                        </div>

                                        {/* City */}
                                        <div className="flex flex-col gap-1">
                                            <label className="text-xs font-medium uppercase tracking-wide" style={{ color: '#4B5563' }}>City *</label>
                                            <input name="city" value={form.city} onChange={handleChange} required
                                                placeholder="City / District / Town"
                                                className="border rounded-md px-3 py-2.5 text-sm focus:outline-none focus:ring-2 transition"
                                                style={{ borderColor: '#E5E7EB' }}
                                            />
                                        </div>

                                        {/* State */}
                                        <div className="flex flex-col gap-1">
                                            <label className="text-xs font-medium uppercase tracking-wide" style={{ color: '#4B5563' }}>State *</label>
                                            <select name="state" value={form.state} onChange={handleChange} required
                                                className="border rounded-md px-3 py-2.5 text-sm focus:outline-none focus:ring-2 transition bg-white"
                                                style={{ borderColor: '#E5E7EB' }}
                                            >
                                                <option value="">Select State</option>
                                                {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                                            </select>
                                        </div>

                                        {/* Address Type */}
                                        <div className="flex flex-col gap-2 sm:col-span-2">
                                            <label className="text-xs font-medium uppercase tracking-wide" style={{ color: '#4B5563' }}>Address Type</label>
                                            <div className="flex gap-3">
                                                {['Home', 'Work', 'Other'].map(type => (
                                                    <label key={type} className="flex items-center gap-2 cursor-pointer">
                                                        <input type="radio" name="addressType" value={type}
                                                            checked={form.addressType === type} onChange={handleChange}
                                                            className="accent-blue-600"
                                                        />
                                                        <span className="text-sm" style={{ color: '#4B5563' }}>{type}</span>
                                                    </label>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Default checkbox */}
                                        <div className="flex items-center gap-2 sm:col-span-2">
                                            <input type="checkbox" id="isDefault" name="isDefault"
                                                checked={form.isDefault} onChange={handleChange}
                                                className="accent-blue-600 w-4 h-4"
                                            />
                                            <label htmlFor="isDefault" className="text-sm cursor-pointer" style={{ color: '#4B5563' }}>
                                                Make this my default address
                                            </label>
                                        </div>
                                    </div>

                                    <div className="flex gap-3 mt-6">
                                        <button type="submit" disabled={saving}
                                            className="px-6 py-2.5 rounded-sm text-white text-sm font-semibold transition-all disabled:opacity-60"
                                            style={{ background: '#2874F1' }}
                                        >
                                            {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Save Address'}
                                        </button>
                                        <button type="button" onClick={() => setShowForm(false)}
                                            className="px-6 py-2.5 rounded-sm text-sm font-medium border transition-all hover:bg-gray-50"
                                            style={{ borderColor: '#E5E7EB', color: '#4B5563' }}
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </form>
                            </div>
                        )}

                        {/* Add new address banner when no form */}
                        {!showForm && (
                            <button
                                onClick={openAdd}
                                className="w-full flex items-center gap-3 bg-white rounded-sm shadow px-6 py-4 mb-4 border-2 border-dashed transition-all hover:shadow-md group"
                                style={{ borderColor: '#2874F1' }}
                            >
                                <span className="w-10 h-10 rounded-full flex items-center justify-center text-white flex-shrink-0"
                                    style={{ background: '#2874F1' }}>
                                    <AddIcon />
                                </span>
                                <span className="font-medium" style={{ color: '#2874F1' }}>Add a new address</span>
                            </button>
                        )}

                        {/* Address Cards */}
                        {loading ? (
                            <div className="bg-white rounded-sm shadow p-10 flex items-center justify-center">
                                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2" style={{ borderColor: '#2874F1' }}></div>
                            </div>
                        ) : addresses.length === 0 ? (
                            <div className="bg-white rounded-sm shadow p-10 text-center">
                                <LocationOnIcon style={{ fontSize: 56, color: '#E5E7EB' }} />
                                <p className="mt-3 font-medium" style={{ color: '#111827' }}>No saved addresses</p>
                                <p className="text-sm mt-1" style={{ color: '#4B5563' }}>Add an address to get started</p>
                            </div>
                        ) : (
                            <div className="flex flex-col gap-3">
                                {addresses.map(addr => (
                                    <div key={addr._id}
                                        className="bg-white rounded-sm shadow px-6 py-5 border-l-4 transition-all hover:shadow-md"
                                        style={{ borderColor: addr.isDefault ? '#2874F1' : '#E5E7EB' }}
                                    >
                                        <div className="flex items-start justify-between gap-4">
                                            <div className="flex-1">
                                                {/* Type badge & default badge */}
                                                <div className="flex items-center gap-2 mb-2 flex-wrap">
                                                    <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold"
                                                        style={{ background: '#EFF6FF', color: '#1E40AF' }}>
                                                        <TypeIcon type={addr.addressType} />
                                                        {addr.addressType}
                                                    </span>
                                                    {addr.isDefault && (
                                                        <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold"
                                                            style={{ background: '#F0FDF4', color: '#22C55E' }}>
                                                            <CheckCircleIcon style={{ fontSize: 13 }} /> Default
                                                        </span>
                                                    )}
                                                </div>

                                                {/* Name & Phone */}
                                                <p className="font-semibold text-sm" style={{ color: '#111827' }}>
                                                    {addr.name} <span className="font-normal ml-2" style={{ color: '#4B5563' }}>{addr.phoneNo}</span>
                                                </p>

                                                {/* Full address */}
                                                <p className="text-sm mt-1 leading-relaxed" style={{ color: '#4B5563' }}>
                                                    {addr.address}, {addr.locality}, {addr.city}, {addr.state} – {addr.pincode}
                                                </p>
                                            </div>

                                            {/* Actions */}
                                            <div className="flex gap-2 flex-shrink-0">
                                                <button onClick={() => openEdit(addr)}
                                                    className="flex items-center gap-1 px-3 py-1.5 rounded-sm text-xs font-medium border transition-all hover:bg-blue-50"
                                                    style={{ borderColor: '#E5E7EB', color: '#2874F1' }}
                                                >
                                                    <EditIcon style={{ fontSize: 14 }} /> Edit
                                                </button>
                                                <button onClick={() => handleDelete(addr._id)}
                                                    className="flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-medium border transition-all hover:bg-red-50"
                                                    style={{ borderColor: '#E5E7EB', color: '#EF4444' }}
                                                >
                                                    <DeleteIcon style={{ fontSize: 14 }} /> Remove
                                                </button>
                                            </div>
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

export default ManageAddresses;
