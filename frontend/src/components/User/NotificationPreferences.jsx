import React, { useState } from 'react';
import MetaData from '../Layouts/MetaData';
import NotificationsIcon from '@mui/icons-material/Notifications';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';

const NotificationPreferences = () => {
    const [activeTab, setActiveTab] = useState("WhatsApp");
    
    // Checkbox settings state for all channels
    const [settings, setSettings] = useState({
        "Desktop Notifications": {
            myOrders: true,
            reminders: true,
            recommendations: true,
            newOffers: true,
            community: true,
            feedback: true,
        },
        "In-App Notifications": {
            myOrders: true,
            reminders: true,
            recommendations: true,
            newOffers: true,
            community: true,
            feedback: true,
        },
        "SMS": {
            myOrders: true,
            reminders: true,
            recommendations: true,
            newOffers: true,
            community: true,
            feedback: true,
        },
        "Email": {
            myOrders: true,
            reminders: true,
            recommendations: true,
            newOffers: true,
            community: true,
            feedback: true,
        },
        "WhatsApp": {
            myOrders: true,
            reminders: true,
            recommendations: true,
            newOffers: true,
            community: true,
            feedback: true,
        }
    });

    // Expand/Collapse states for options
    const [expandedOptions, setExpandedOptions] = useState({
        myOrders: false,
        reminders: false,
        recommendations: false,
        newOffers: false,
        community: false,
        feedback: false,
    });

    const toggleExpand = (key) => {
        setExpandedOptions(prev => ({
            ...prev,
            [key]: !prev[key]
        }));
    };

    const toggleSetting = (tab, key) => {
        setSettings(prev => ({
            ...prev,
            [tab]: {
                ...prev[tab],
                [key]: !prev[tab][key]
            }
        }));
    };

    const tabs = [
        "Desktop Notifications",
        "In-App Notifications",
        "SMS",
        "Email",
        "WhatsApp"
    ];

    const tabDescriptions = {
        "Desktop Notifications": "Get instant browser alert notifications on your desktop computer",
        "In-App Notifications": "Receive alerts inside the web application notifications tray",
        "SMS": "Get text messages on your Cartiva registered mobile number",
        "Email": "Receive updates in your registered email address inbox",
        "WhatsApp": "Get instant messages on your Cartiva registered WhatsApp number"
    };

    const options = [
        {
            key: "myOrders",
            title: "My Orders",
            subtitle: "Latest updates on your orders",
            desc: "Get real-time tracking, delivery status, delays, and transaction receipts."
        },
        {
            key: "reminders",
            title: "Reminders",
            subtitle: "Price Drops, Back-In-stock Products, etc.",
            desc: "Never miss out on products left in your cart, price drops of wishlisted items, and when items come back in stock."
        },
        {
            key: "recommendations",
            title: "Recommendations by Cartiva",
            subtitle: "Products, offers and curated content based on your interest",
            desc: "Personalized suggestions, curated collections, seasonal trends, and items styled just for you."
        },
        {
            key: "newOffers",
            title: "New Offers",
            subtitle: "Top Deals and more",
            desc: "Be the first to know about early access sales, bank offers, flash discounts, and festive deals."
        },
        {
            key: "community",
            title: "My Cartiva Community",
            subtitle: "Profile updates, Newsletters, etc.",
            desc: "Stay updated on membership status, community events, milestone rewards, and newsletters."
        },
        {
            key: "feedback",
            title: "Feedback and Review",
            subtitle: "Rating and Reviews for your purchase",
            desc: "Help other shoppers by sharing your feedback, answering product questions, and rating your shopping experience."
        }
    ];

    return (
        <>
            <MetaData title="Notification Preferences" />
            <div className="w-full bg-[#f1f3f6] min-h-screen pt-20 pb-10">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-4 px-4">
                    
                    {/* Left Sidebar */}
                    <div className="w-full md:w-1/4 bg-white shadow rounded-sm p-4 h-fit">
                        <div className="flex items-center gap-3 border-b pb-4 mb-4">
                            <NotificationsIcon className="text-primary-blue" sx={{ fontSize: "28px" }} />
                            <span className="font-semibold text-gray-500 uppercase tracking-wider text-sm">
                                Notification Preferences
                            </span>
                        </div>
                        <ul className="flex flex-col">
                            {tabs.map((tab) => (
                                <li key={tab}>
                                    <button
                                        onClick={() => setActiveTab(tab)}
                                        className={`w-full text-left py-4 px-3 flex justify-between items-center text-sm font-medium transition-colors border-b last:border-b-0 ${
                                            activeTab === tab 
                                                ? "text-primary-blue bg-blue-50/50 border-r-4 border-r-primary-blue font-semibold" 
                                                : "text-gray-700 hover:bg-gray-50"
                                        }`}
                                    >
                                        {tab}
                                        <ChevronRightIcon sx={{ fontSize: "18px" }} className={activeTab === tab ? "text-primary-blue" : "text-gray-400"} />
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Right Panel */}
                    <div className="w-full md:w-3/4 bg-white shadow rounded-sm p-6 md:p-8 flex flex-col md:flex-row justify-between relative overflow-hidden min-h-[500px]">
                        
                        {/* Tab Content Area */}
                        <div className="w-full md:w-7/12 z-10">
                            <h2 className="text-2xl font-semibold text-gray-800">{activeTab}</h2>
                            <p className="text-sm text-gray-500 mt-2 mb-6">
                                {tabDescriptions[activeTab]}
                            </p>
                            
                            <div className="space-y-4">
                                {options.map((opt) => (
                                    <div key={opt.key} className="border-b pb-4">
                                        <div className="flex items-start gap-4">
                                            <input
                                                type="checkbox"
                                                id={opt.key}
                                                checked={settings[activeTab][opt.key]}
                                                onChange={() => toggleSetting(activeTab, opt.key)}
                                                className="mt-1.5 h-4.5 w-4.5 cursor-pointer accent-primary-blue rounded border-gray-300 text-primary-blue focus:ring-primary-blue"
                                            />
                                            <div className="flex-1">
                                                <div className="flex justify-between items-center cursor-pointer" onClick={() => toggleExpand(opt.key)}>
                                                    <div>
                                                        <label htmlFor={opt.key} className="font-medium text-gray-800 text-base cursor-pointer">
                                                            {opt.title}
                                                        </label>
                                                        <p className="text-xs text-gray-400 mt-0.5">
                                                            {opt.subtitle}
                                                        </p>
                                                    </div>
                                                    <button className="text-gray-400 hover:text-gray-600 p-1">
                                                        {expandedOptions[opt.key] ? (
                                                            <ExpandLessIcon sx={{ fontSize: "20px" }} />
                                                        ) : (
                                                            <ExpandMoreIcon sx={{ fontSize: "20px" }} />
                                                        )}
                                                    </button>
                                                </div>
                                                
                                                {/* Expandable detail description */}
                                                {expandedOptions[opt.key] && (
                                                    <div className="mt-3 text-sm text-gray-500 bg-gray-50 p-3 rounded-sm border-l-2 border-primary-blue animate-fade-in">
                                                        {opt.desc}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Graphic Illustration Column */}
                        <div className="hidden md:flex w-4/12 justify-center items-start pt-8">
                            <div className="relative flex flex-col items-center select-none">
                                {/* SVG Illustration of Notification Center/Hub */}
                                <svg width="220" height="220" viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform hover:scale-105 transition-transform duration-500">
                                    {/* Central glowing hub */}
                                    <circle cx="110" cy="110" r="35" fill="#1A73E8" />
                                    <circle cx="110" cy="110" r="45" stroke="#1A73E8" strokeWidth="1" strokeDasharray="4 4" className="animate-spin" style={{ animationDuration: '20s' }} />
                                    <path d="M110 95C103.92 95 99 99.92 99 106V117L95 121V123H125V121L121 117V106C121 99.92 116.08 95 110 95ZM110 127C112.2 127 114 125.2 114 123H106C106 125.2 107.8 127 110 127Z" fill="#FFE082" />
                                    
                                    {/* Connecting lines */}
                                    <path d="M110 65V35" stroke="#E0E0E0" strokeWidth="2" strokeDasharray="3 3" />
                                    <path d="M65 110H35" stroke="#E0E0E0" strokeWidth="2" strokeDasharray="3 3" />
                                    <path d="M155 110H185" stroke="#E0E0E0" strokeWidth="2" strokeDasharray="3 3" />
                                    <path d="M78 78L56 56" stroke="#E0E0E0" strokeWidth="2" strokeDasharray="3 3" />
                                    <path d="M142 78L164 56" stroke="#E0E0E0" strokeWidth="2" strokeDasharray="3 3" />
                                    <path d="M78 142L56 164" stroke="#E0E0E0" strokeWidth="2" strokeDasharray="3 3" />
                                    <path d="M142 142L164 164" stroke="#E0E0E0" strokeWidth="2" strokeDasharray="3 3" />
                                    
                                    {/* Satellite notification channels/badges */}
                                    {/* Email */}
                                    <g transform="translate(95, 10)">
                                        <rect width="30" height="22" rx="4" fill="#FFC107" />
                                        <path d="M5 6L15 13L25 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </g>
                                    
                                    {/* Shopping bag */}
                                    <g transform="translate(170, 45)">
                                        <rect width="28" height="28" rx="6" fill="#FFC107" />
                                        <path d="M9 10V8C9 5.23858 11.2386 3 14 3C16.7614 3 19 5.23858 19 8V10" stroke="white" strokeWidth="2" />
                                        <circle cx="11" cy="16" r="1.5" fill="white" />
                                        <circle cx="17" cy="16" r="1.5" fill="white" />
                                    </g>
                                    
                                    {/* Desktop notification */}
                                    <g transform="translate(180, 115)">
                                        <rect width="26" height="24" rx="4" fill="#FFC107" />
                                        <rect x="5" y="5" width="16" height="10" fill="white" />
                                        <line x1="8" y1="20" x2="18" y2="20" stroke="white" strokeWidth="2" />
                                    </g>
                                    
                                    {/* SMS/Phone */}
                                    <g transform="translate(140, 175)">
                                        <rect width="20" height="30" rx="4" fill="#FFC107" />
                                        <rect x="3" y="3" width="14" height="20" fill="white" />
                                        <circle cx="10" cy="26" r="1.5" fill="white" />
                                    </g>
                                    
                                    {/* Chat bubbble */}
                                    <g transform="translate(60, 180)">
                                        <rect width="28" height="22" rx="6" fill="#FFC107" />
                                        <path d="M10 22L7 26V22H10Z" fill="#FFC107" />
                                        <circle cx="9" cy="11" r="1.5" fill="white" />
                                        <circle cx="14" cy="11" r="1.5" fill="white" />
                                        <circle cx="19" cy="11" r="1.5" fill="white" />
                                    </g>
                                    
                                    {/* Settings cog */}
                                    <g transform="translate(15, 120)">
                                        <rect width="26" height="26" rx="6" fill="#FFC107" />
                                        <circle cx="13" cy="13" r="5" stroke="white" strokeWidth="2" />
                                        <line x1="13" y1="5" x2="13" y2="8" stroke="white" strokeWidth="2" />
                                        <line x1="13" y1="18" x2="13" y2="21" stroke="white" strokeWidth="2" />
                                        <line x1="5" y1="13" x2="8" y2="13" stroke="white" strokeWidth="2" />
                                        <line x1="18" y1="13" x2="21" y2="13" stroke="white" strokeWidth="2" />
                                    </g>
                                    
                                    {/* In-app notification bell */}
                                    <g transform="translate(15, 50)">
                                        <rect width="26" height="26" rx="6" fill="#FFC107" />
                                        <path d="M13 18C14.1 18 15 17.1 15 16H11C11 17.1 11.9 18 13 18ZM17.5 13.5V10.5C17.5 7.93 16.13 5.82 13.75 5.25V4.68C13.75 4.03 13.22 3.5 12.57 3.5C11.92 3.5 11.39 4.03 11.39 4.68V5.25C9 5.82 7.63 7.92 7.63 10.5V13.5L6 15.12V16H19.14V15.12L17.5 13.5Z" fill="white" />
                                    </g>
                                    
                                    {/* Little sparkling star elements */}
                                    <path d="M45 105L47 107M47 107L49 105M47 107L45 109M47 107L49 109" stroke="#FFC107" strokeWidth="1.5" />
                                    <path d="M165 100L167 102M167 102L169 100M167 102L165 104M167 102L169 104" stroke="#FFC107" strokeWidth="1.5" />
                                    <path d="M108 168L110 170M110 170L112 168M110 170L108 172M110 170L112 172" stroke="#FFC107" strokeWidth="1.5" />
                                </svg>
                                <span className="text-xs font-semibold text-[#FFC107] uppercase mt-2 tracking-widest bg-amber-50 px-3 py-1 rounded-full border border-amber-200 shadow-sm animate-pulse">
                                    Notification Hub
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default NotificationPreferences;
