import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { useSnackbar } from 'notistack';
import { logoutUser } from '../../actions/userAction';

// MUI Icons matching Flipkart's sidebar exactly
import FolderIcon from '@mui/icons-material/Folder';
import PersonIcon from '@mui/icons-material/Person';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import FolderSharedIcon from '@mui/icons-material/FolderShared';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import PowerSettingsNewIcon from '@mui/icons-material/PowerSettingsNew';

const Sidebar = ({ activeTab }) => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { enqueueSnackbar } = useSnackbar();
    const { user } = useSelector(state => state.user);

    const handleLogout = () => {
        dispatch(logoutUser());
        enqueueSnackbar("Logged out successfully", { variant: "success" });
        navigate("/login");
    };

    // Sub-link under a section
    const SubLink = ({ to, tab, label, badge }) => {
        const isActive = activeTab === tab;
        return (
            <Link
                to={to}
                style={{
                    display: 'block',
                    padding: '9px 16px 9px 44px',
                    fontSize: '14px',
                    color: isActive ? '#2874f0' : '#333',
                    fontWeight: isActive ? '600' : '400',
                    background: 'transparent',
                    borderLeft: isActive ? '3px solid #2874f0' : '3px solid transparent',
                    transition: 'all 0.15s ease',
                    textDecoration: 'none',
                }}
                onMouseEnter={e => { if (!isActive) e.currentTarget.style.color = '#2874f0'; }}
                onMouseLeave={e => { if (!isActive) e.currentTarget.style.color = '#333'; }}
            >
                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    {label}
                    {badge && <span style={{ color: '#388e3c', fontWeight: '600', fontSize: '13px' }}>{badge}</span>}
                </span>
            </Link>
        );
    };

    // Section header row
    const SectionHeader = ({ icon, label }) => (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '14px 16px 10px',
            borderTop: '1px solid #f0f0f0',
        }}>
            <span style={{ color: '#2874f0', display: 'flex', alignItems: 'center' }}>{icon}</span>
            <span style={{
                fontSize: '12px',
                fontWeight: '700',
                color: '#666',
                letterSpacing: '0.8px',
                textTransform: 'uppercase',
            }}>{label}</span>
        </div>
    );

    return (
        <div style={{ width: '250px', flexShrink: 0 }} className="hidden sm:flex flex-col gap-3">

            {/* Hello Card */}
            <div style={{
                background: '#fff',
                borderRadius: '2px',
                boxShadow: '0 1px 4px rgba(0,0,0,0.12)',
                padding: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
            }}>
                <div style={{
                    width: '52px',
                    height: '52px',
                    borderRadius: '50%',
                    background: '#FFB900',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                    flexShrink: 0,
                }}>
                    <img
                        draggable="false"
                        src={user.avatar.url}
                        alt="Avatar"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
                    />
                </div>
                <div>
                    <p style={{ fontSize: '13px', color: '#878787', marginBottom: '2px' }}>Hello,</p>
                    <p style={{ fontSize: '15px', fontWeight: '700', color: '#212121' }}>{user.name.split(' ')[0]}</p>
                </div>
            </div>

            {/* Navigation Card */}
            <div style={{
                background: '#fff',
                borderRadius: '2px',
                boxShadow: '0 1px 4px rgba(0,0,0,0.12)',
                overflow: 'hidden',
            }}>

                {/* ─── MY ORDERS ─── */}
                <div style={{ borderBottom: '1px solid #f0f0f0' }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '14px 16px',
                        cursor: 'pointer',
                    }}>
                        <span style={{ color: '#2874f0', display: 'flex' }}>
                            <FolderIcon style={{ fontSize: 20 }} />
                        </span>
                        <Link
                            to="/orders"
                            style={{
                                flex: 1,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                fontSize: '12px',
                                fontWeight: '700',
                                color: activeTab === 'orders' ? '#2874f0' : '#666',
                                letterSpacing: '0.8px',
                                textTransform: 'uppercase',
                                textDecoration: 'none',
                            }}
                        >
                            MY ORDERS
                            <ChevronRightIcon style={{ fontSize: 18, color: '#999' }} />
                        </Link>
                    </div>
                </div>

                {/* ─── ACCOUNT SETTINGS ─── */}
                <SectionHeader icon={<PersonIcon style={{ fontSize: 20 }} />} label="Account Settings" />
                <SubLink to="/account" tab="profile" label="Profile Information" />
                <SubLink to="/account/addresses" tab="addresses" label="Manage Addresses" />
                <SubLink to="/account/pan" tab="pan" label="PAN Card Information" />

                {/* ─── PAYMENTS ─── */}
                <SectionHeader icon={<CreditCardIcon style={{ fontSize: 20 }} />} label="Payments" />
                <SubLink to="/account/giftcards" tab="giftcards" label="Gift Cards" badge="₹0" />
                <SubLink to="/" tab="savedUpi" label="Saved UPI" />
                <SubLink to="/" tab="savedCards" label="Saved Cards" />

                {/* ─── MY STUFF ─── */}
                <SectionHeader icon={<FolderSharedIcon style={{ fontSize: 20 }} />} label="My Stuff" />
                <SubLink to="/account/coupons" tab="coupons" label="My Coupons" />
                <SubLink to="/account/reviews" tab="reviews" label="My Reviews & Ratings" />
                <SubLink to="/" tab="notifications" label="All Notifications" />
                <SubLink to="/wishlist" tab="wishlist" label="My Wishlist" />
                <SubLink to="/sellings/me" tab="sellings" label="My Sellings" />

                {/* ─── LOGOUT ─── */}
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '14px 16px',
                        borderTop: '1px solid #f0f0f0',
                        cursor: 'pointer',
                    }}
                    onClick={handleLogout}
                    onMouseEnter={e => e.currentTarget.style.background = '#fff5f5'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                    <PowerSettingsNewIcon style={{ fontSize: 20, color: '#2874f0' }} />
                    <span style={{ fontSize: '13px', fontWeight: '600', color: '#2874f0', flex: 1 }}>Logout</span>
                    <ChevronRightIcon style={{ fontSize: 18, color: '#999' }} />
                </div>

            </div>
        </div>
    );
};

export default Sidebar;
