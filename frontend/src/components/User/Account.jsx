import { useEffect } from 'react';
import Sidebar from './Sidebar';
import { useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import Loader from '../Layouts/Loader';
import MetaData from '../Layouts/MetaData';

// Icons
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import MaleIcon from '@mui/icons-material/Male';
import FemaleIcon from '@mui/icons-material/Female';
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

const Account = () => {

    const navigate = useNavigate();
    const { user, loading, isAuthenticated } = useSelector(state => state.user);

    useEffect(() => {
        if (isAuthenticated === false) {
            navigate("/login");
        }
    }, [isAuthenticated, navigate]);

    const getFirstName = () => user.name.split(" ")[0];
    const getLastName = () => {
        const parts = user.name.split(" ");
        return parts.length > 1 ? parts.slice(1).join(" ") : "";
    };

    const InfoField = ({ label, value, icon }) => (
        <div className="flex flex-col gap-1">
            <label className="text-xs font-medium uppercase tracking-wide" style={{ color: '#9CA3AF' }}>{label}</label>
            <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg border"
                style={{ borderColor: '#E5E7EB', background: '#FAFAFA' }}>
                {icon && <span style={{ color: '#9CA3AF', display: 'flex', fontSize: 16 }}>{icon}</span>}
                <span className="text-sm" style={{ color: '#111827' }}>{value || '—'}</span>
            </div>
        </div>
    );

    const faqItems = [
        {
            q: "What happens when I update my email address (or mobile number)?",
            a: "Your login email id changes, likewise. You'll receive all account related communication on your updated email address.",
        },
        {
            q: "When will my account be updated with the new email address?",
            a: "It happens as soon as you confirm the verification code sent to your email and save the changes.",
        },
        {
            q: "What happens to my existing account when I update my email address?",
            a: "Updating your email doesn't invalidate your account. Your account remains fully functional — order history, saved info and personal details are preserved.",
        },
        {
            q: "Does my Seller account get affected when I update my email address?",
            a: "We have a 'single sign-on' policy. Any changes will reflect in your Seller account also.",
        },
    ];

    return (
        <>
            <MetaData title="My Profile | ShopWave" />

            {loading ? <Loader /> :
                <main className="w-full mt-16" style={{ background: '#F8FAFC', minHeight: '100vh' }}>

                    <div className="flex gap-4 sm:w-11/12 sm:mt-4 m-auto pb-8">

                        <Sidebar activeTab="profile" />

                        {/* Main Content */}
                        <div className="flex-1 flex flex-col gap-4">

                            {/* ── Personal Information Card ── */}
                            <div className="bg-white rounded-sm shadow-sm overflow-hidden">

                                {/* Card Header */}
                                <div className="flex items-center justify-between px-6 py-4"
                                    style={{ borderBottom: '1px solid #F0F0F0' }}>
                                    <div className="flex items-center gap-2">
                                        <PersonOutlineIcon style={{ color: '#2563EB', fontSize: 22 }} />
                                        <h2 className="font-semibold text-base" style={{ color: '#111827' }}>Personal Information</h2>
                                    </div>
                                    <Link
                                        to="/account/update"
                                        className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold border transition-all hover:shadow-sm"
                                        style={{ borderColor: '#2563EB', color: '#2563EB', background: '#EFF6FF' }}
                                    >
                                        <EditOutlinedIcon style={{ fontSize: 14 }} /> Edit
                                    </Link>
                                </div>

                                {/* Avatar + Info */}
                                <div className="p-6">
                                    <div className="flex flex-col sm:flex-row items-start gap-6">

                                        {/* Avatar */}
                                        <div className="flex flex-col items-center gap-3 flex-shrink-0">
                                            <div className="relative">
                                                <img
                                                    draggable="false"
                                                    className="w-24 h-24 rounded-full object-cover shadow-md"
                                                    style={{ border: '3px solid #2563EB' }}
                                                    src={user.avatar.url}
                                                    alt="Avatar"
                                                />
                                                <div className="absolute bottom-1 right-1 w-5 h-5 rounded-full border-2 border-white flex items-center justify-center"
                                                    style={{ background: '#22C55E' }}>
                                                </div>
                                            </div>
                                            <Link to="/account/update"
                                                className="text-xs font-medium"
                                                style={{ color: '#2563EB' }}>
                                                Change Photo
                                            </Link>
                                        </div>

                                        {/* Fields Grid */}
                                        <div className="flex-1 w-full">
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                <InfoField label="First Name" value={getFirstName()} icon={<PersonOutlineIcon style={{ fontSize: 16 }} />} />
                                                <InfoField label="Last Name" value={getLastName()} icon={<PersonOutlineIcon style={{ fontSize: 16 }} />} />
                                            </div>

                                            {/* Gender */}
                                            <div className="mt-4">
                                                <label className="text-xs font-medium uppercase tracking-wide" style={{ color: '#9CA3AF' }}>Your Gender</label>
                                                <div className="flex items-center gap-6 mt-2">
                                                    <label className="flex items-center gap-2 cursor-pointer group">
                                                        <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${user.gender === 'male' ? 'border-blue-600' : 'border-gray-300'}`}
                                                            style={{ borderColor: user.gender === 'male' ? '#2563EB' : '#D1D5DB' }}>
                                                            {user.gender === 'male' && (
                                                                <div className="w-2 h-2 rounded-full" style={{ background: '#2563EB' }} />
                                                            )}
                                                        </div>
                                                        <span className="flex items-center gap-1.5 text-sm" style={{ color: user.gender === 'male' ? '#2563EB' : '#4B5563' }}>
                                                            <MaleIcon style={{ fontSize: 18, color: user.gender === 'male' ? '#2563EB' : '#9CA3AF' }} /> Male
                                                        </span>
                                                    </label>
                                                    <label className="flex items-center gap-2 cursor-pointer">
                                                        <div className="w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all"
                                                            style={{ borderColor: user.gender === 'female' ? '#2563EB' : '#D1D5DB' }}>
                                                            {user.gender === 'female' && (
                                                                <div className="w-2 h-2 rounded-full" style={{ background: '#2563EB' }} />
                                                            )}
                                                        </div>
                                                        <span className="flex items-center gap-1.5 text-sm" style={{ color: user.gender === 'female' ? '#2563EB' : '#4B5563' }}>
                                                            <FemaleIcon style={{ fontSize: 18, color: user.gender === 'female' ? '#2563EB' : '#9CA3AF' }} /> Female
                                                        </span>
                                                    </label>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* ── Email Address Card ── */}
                            <div className="bg-white rounded-sm shadow-sm overflow-hidden">
                                <div className="flex items-center justify-between px-6 py-4"
                                    style={{ borderBottom: '1px solid #F0F0F0' }}>
                                    <div className="flex items-center gap-2">
                                        <EmailOutlinedIcon style={{ color: '#2563EB', fontSize: 22 }} />
                                        <h2 className="font-semibold text-base" style={{ color: '#111827' }}>Email Address</h2>
                                    </div>
                                    <div className="flex gap-2">
                                        <Link to="/account/update"
                                            className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all hover:shadow-sm"
                                            style={{ borderColor: '#2563EB', color: '#2563EB', background: '#EFF6FF' }}>
                                            <EditOutlinedIcon style={{ fontSize: 13 }} /> Edit
                                        </Link>
                                        <Link to="/password/update"
                                            className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all hover:shadow-sm"
                                            style={{ borderColor: '#E5E7EB', color: '#4B5563' }}>
                                            Change Password
                                        </Link>
                                    </div>
                                </div>
                                <div className="p-6">
                                    <div className="flex items-center gap-3">
                                        <InfoField label="Email Address" value={user.email} icon={<EmailOutlinedIcon style={{ fontSize: 16 }} />} />
                                        <div className="flex items-center gap-1.5 mt-5 flex-shrink-0 px-3 py-1 rounded-full"
                                            style={{ background: '#F0FDF4' }}>
                                            <VerifiedUserOutlinedIcon style={{ fontSize: 14, color: '#22C55E' }} />
                                            <span className="text-xs font-medium" style={{ color: '#22C55E' }}>Verified</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* ── Mobile Number Card ── */}
                            <div className="bg-white rounded-sm shadow-sm overflow-hidden">
                                <div className="flex items-center justify-between px-6 py-4"
                                    style={{ borderBottom: '1px solid #F0F0F0' }}>
                                    <div className="flex items-center gap-2">
                                        <PhoneOutlinedIcon style={{ color: '#2563EB', fontSize: 22 }} />
                                        <h2 className="font-semibold text-base" style={{ color: '#111827' }}>Mobile Number</h2>
                                    </div>
                                    <button
                                        className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all hover:shadow-sm"
                                        style={{ borderColor: '#2563EB', color: '#2563EB', background: '#EFF6FF' }}>
                                        <EditOutlinedIcon style={{ fontSize: 13 }} /> Edit
                                    </button>
                                </div>
                                <div className="p-6">
                                    <InfoField label="Mobile Number" value="+91 98765 43210" icon={<PhoneOutlinedIcon style={{ fontSize: 16 }} />} />
                                </div>
                            </div>

                            {/* ── Quick Links ── */}
                            <div className="bg-white rounded-sm shadow-sm overflow-hidden">
                                <div className="px-6 py-4" style={{ borderBottom: '1px solid #F0F0F0' }}>
                                    <div className="flex items-center gap-2">
                                        <ShieldOutlinedIcon style={{ color: '#2563EB', fontSize: 22 }} />
                                        <h2 className="font-semibold text-base" style={{ color: '#111827' }}>Account Security</h2>
                                    </div>
                                </div>
                                <div>
                                    {[
                                        { label: 'Update Profile', sub: 'Name, avatar and gender', to: '/account/update' },
                                        { label: 'Change Password', sub: 'Update your login password', to: '/password/update' },
                                        { label: 'Manage Addresses', sub: 'Add, edit or remove delivery addresses', to: '/account/addresses' },
                                    ].map((item, i) => (
                                        <Link key={i} to={item.to}
                                            className="flex items-center justify-between px-6 py-3.5 transition-all hover:bg-blue-50 group"
                                            style={{ borderBottom: i < 2 ? '1px solid #F0F0F0' : 'none' }}>
                                            <div>
                                                <p className="text-sm font-medium" style={{ color: '#111827' }}>{item.label}</p>
                                                <p className="text-xs mt-0.5" style={{ color: '#9CA3AF' }}>{item.sub}</p>
                                            </div>
                                            <ChevronRightIcon style={{ fontSize: 20, color: '#9CA3AF' }} className="group-hover:text-blue-600 transition-colors" />
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            {/* ── FAQs Card ── */}
                            <div className="bg-white rounded-sm shadow-sm overflow-hidden">
                                <div className="px-6 py-4" style={{ borderBottom: '1px solid #F0F0F0' }}>
                                    <div className="flex items-center gap-2">
                                        <HelpOutlineIcon style={{ color: '#2563EB', fontSize: 22 }} />
                                        <h2 className="font-semibold text-base" style={{ color: '#111827' }}>FAQs</h2>
                                    </div>
                                </div>
                                <div className="px-6 py-4 flex flex-col gap-4">
                                    {faqItems.map((item, i) => (
                                        <div key={i} className="flex flex-col gap-1">
                                            <p className="text-sm font-medium" style={{ color: '#111827' }}>{item.q}</p>
                                            <p className="text-sm leading-relaxed" style={{ color: '#6B7280' }}>{item.a}</p>
                                            {i < faqItems.length - 1 && <hr className="mt-3" style={{ borderColor: '#F0F0F0' }} />}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* ── Deactivate Account ── */}
                            <div className="flex items-center justify-between bg-white rounded-sm shadow-sm px-6 py-4">
                                <div>
                                    <p className="text-sm font-medium" style={{ color: '#111827' }}>Deactivate Account</p>
                                    <p className="text-xs mt-0.5" style={{ color: '#9CA3AF' }}>This will disable your account and all associated data</p>
                                </div>
                                <Link to="/"
                                    className="text-sm font-medium px-4 py-2 rounded-md border transition-all hover:bg-red-50"
                                    style={{ color: '#EF4444', borderColor: '#FECACA' }}>
                                    Deactivate
                                </Link>
                            </div>

                        </div>
                    </div>
                </main>
            }
        </>
    );
};

export default Account;
