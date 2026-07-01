import React, { useState } from 'react';
import { categories } from '../../utils/constants';
import MetaData from '../Layouts/MetaData';
import InfoIcon from '@mui/icons-material/Info';
import PhoneIcon from '@mui/icons-material/Phone';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import CloseIcon from '@mui/icons-material/Close';
import AddIcon from '@mui/icons-material/Add';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import DoneIcon from '@mui/icons-material/Done';

const SellProductWizard = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const [submitted, setSubmitted] = useState(false);

    // Main Wizard Form State
    const [formData, setFormData] = useState({
        // Step 1: Product Info
        productName: "",
        category: "",
        brand: "",
        modelNumber: "",
        description: "",
        highlights: ["Good Condition", "Less Used", "Original Product", "Fast Delivery"],
        newHighlight: "",

        // Step 2: Product Details
        condition: "Good",
        warranty: "",
        returnPolicy: "",
        reasonForSelling: "",
        specifications: [
            { key: "Storage", value: "128GB" },
            { key: "RAM", value: "8GB" },
            { key: "Color", value: "Black" },
            { key: "Battery", value: "5000mAh" }
        ],
        newSpecName: "",
        newSpecValue: "",

        // Step 3: Pricing & Stock
        price: "",
        mrp: "",
        discount: 0,
        negotiable: false,
        stock: 1,
        images: [],

        // Step 4: Shipping & Delivery
        deliveryOptions: {
            homeDelivery: true,
            pickup: true,
            cod: true
        },
        shippingCharges: "Free Shipping",
        deliveryTime: "",
        pincode: "",
        state: "",
        city: "",
        address: "",

        // Step 5: Terms
        agreeTerms: false
    });

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => {
            const updated = {
                ...prev,
                [name]: type === 'checkbox' ? checked : value
            };
            // Auto calculate discount if price and MRP are available
            if ((name === 'price' || name === 'mrp') && updated.price && updated.mrp) {
                const p = parseFloat(updated.price);
                const m = parseFloat(updated.mrp);
                if (m > p) {
                    updated.discount = Math.round(((m - p) / m) * 100);
                } else {
                    updated.discount = 0;
                }
            }
            return updated;
        });
    };

    const handleNestedChange = (parent, field, value) => {
        setFormData(prev => ({
            ...prev,
            [parent]: {
                ...prev[parent],
                [field]: value
            }
        }));
    };

    // Add Highlight/Key feature
    const addHighlight = () => {
        if (formData.newHighlight.trim()) {
            setFormData(prev => ({
                ...prev,
                highlights: [...prev.highlights, prev.newHighlight.trim()],
                newHighlight: ""
            }));
        }
    };

    const removeHighlight = (index) => {
        setFormData(prev => ({
            ...prev,
            highlights: prev.highlights.filter((_, i) => i !== index)
        }));
    };

    // Add Specification
    const addSpecification = () => {
        if (formData.newSpecName.trim() && formData.newSpecValue.trim()) {
            setFormData(prev => ({
                ...prev,
                specifications: [
                    ...prev.specifications,
                    { key: formData.newSpecName.trim(), value: formData.newSpecValue.trim() }
                ],
                newSpecName: "",
                newSpecValue: ""
            }));
        }
    };

    const removeSpecification = (index) => {
        setFormData(prev => ({
            ...prev,
            specifications: prev.specifications.filter((_, i) => i !== index)
        }));
    };

    // Image Upload handler reading files as base64
    const handleImageUpload = (e) => {
        const files = Array.from(e.target.files);
        if (files.length + formData.images.length > 8) {
            alert("You can upload up to 8 images only.");
            return;
        }
        
        files.forEach(file => {
            const reader = new FileReader();
            reader.onload = () => {
                if (reader.readyState === 2) {
                    setFormData(prev => ({
                        ...prev,
                        images: [...prev.images, reader.result]
                    }));
                }
            };
            reader.readAsDataURL(file);
        });
    };

    const removeImage = (index) => {
        setFormData(prev => ({
            ...prev,
            images: prev.images.filter((_, i) => i !== index)
        }));
    };

    const nextStep = () => {
        if (currentStep < 5) setCurrentStep(prev => prev + 1);
    };

    const prevStep = () => {
        if (currentStep > 1) setCurrentStep(prev => prev - 1);
    };

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.agreeTerms) {
            alert("Please agree to the Terms & Conditions to submit.");
            return;
        }

        setIsSubmitting(true);

        try {
            // Prepare body matching backend expectations: title & description
            const specList = formData.specifications.map(s => ({
                title: s.key,
                description: s.value
            }));

            const body = {
                name: formData.productName,
                description: formData.description,
                highlights: formData.highlights,
                specifications: specList,
                price: parseFloat(formData.price),
                cuttedPrice: formData.mrp ? parseFloat(formData.mrp) : parseFloat(formData.price),
                category: formData.category,
                brandname: formData.brand,
                stock: parseInt(formData.stock),
                warranty: formData.warranty ? parseInt(formData.warranty) : 1,
                images: formData.images
            };

            const response = await fetch('/api/v1/product/new', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify(body)
            });

            const data = await response.json();

            if (data.success) {
                setSubmitted(true);
            } else {
                alert(data.message || "Failed to submit product.");
            }
        } catch (err) {
            console.error(err);
            alert("An error occurred during submission: " + err.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    // categories imported from utils/constants

    const conditions = ["Brand New", "Like New", "Good", "Fair", "Refurbished"];
    const warranties = ["No Warranty", "3 Months Brand Warranty", "6 Months Brand Warranty", "1 Year Brand Warranty", "Seller Warranty"];
    const returns = ["No Returns", "7 Days Replacement", "10 Days Replacement", "7 Days Refund"];
    const shippingMethods = ["Free Shipping", "Buyer Pays", "Seller Pays"];

    return (
        <>
            <MetaData title="Sell Your Product on Cartiva" />
            <div className="w-full bg-[#f8f9fa] min-h-screen pt-24 pb-16">
                
                {/* Breadcrumb navigation */}
                <div className="max-w-7xl mx-auto px-4 mb-6">
                    <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
                        <span>Home</span>
                        <span>/</span>
                        <span>Sell on Cartiva</span>
                        <span>/</span>
                        <span className="text-primary-blue font-semibold">Add Product</span>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row gap-6">
                    
                    {/* Left Sidebar Steps Indicator */}
                    <div className="w-full lg:w-3/12 flex flex-col gap-6">
                        <div className="bg-white shadow-sm border border-gray-100 rounded p-6">
                            <h2 className="text-xl font-bold text-gray-800 mb-2">Sell Your Product</h2>
                            <p className="text-xs text-gray-400 mb-6">Fill in the details below to list your product on Cartiva.</p>

                            <div className="space-y-6 relative">
                                {[
                                    { step: 1, label: "Product Information" },
                                    { step: 2, label: "Product Details" },
                                    { step: 3, label: "Pricing & Stock" },
                                    { step: 4, label: "Shipping & Delivery" },
                                    { step: 5, label: "Preview & Submit" }
                                ].map((item) => (
                                    <div key={item.step} className="flex items-center gap-4 relative z-10 cursor-pointer" onClick={() => setCurrentStep(item.step)}>
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-xs border-2 transition-all ${
                                            currentStep === item.step
                                                ? "bg-primary-blue border-primary-blue text-white shadow-md shadow-amber-200"
                                                : currentStep > item.step
                                                    ? "bg-[#8BBB7A] border-[#8BBB7A] text-white"
                                                    : "bg-white border-gray-200 text-gray-400"
                                        }`}>
                                            {currentStep > item.step ? <DoneIcon sx={{ fontSize: "16px" }} /> : item.step}
                                        </div>
                                        <span className={`text-xs font-semibold uppercase tracking-wider transition-colors ${
                                            currentStep === item.step ? "text-primary-blue font-bold" : "text-gray-500"
                                        }`}>
                                            {item.label}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Help Support Panel */}
                        <div className="bg-white shadow-sm border border-gray-100 rounded p-6">
                            <h4 className="font-semibold text-gray-800 text-sm mb-2">Need Help?</h4>
                            <p className="text-xs text-gray-400 mb-4">If you face any issues while listing your product, our support team is here to help.</p>
                            <button className="w-full flex items-center justify-center gap-2 border border-primary-blue hover:bg-amber-50/50 text-primary-blue font-medium py-2 rounded text-xs transition-colors">
                                <PhoneIcon sx={{ fontSize: "16px" }} />
                                Contact Support
                            </button>
                        </div>
                    </div>

                    {/* Middle Step Content Form */}
                    <div className="w-full lg:w-6/12 bg-white shadow-sm border border-gray-100 rounded p-6 md:p-8 flex flex-col justify-between min-h-[600px]">
                        
                        {submitted ? (
                            <div className="text-center py-16">
                                <div className="w-20 h-20 bg-emerald-100 text-[#8BBB7A] rounded-full flex items-center justify-center mx-auto mb-6">
                                    <DoneIcon sx={{ fontSize: "48px" }} />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-800">Submitted Successfully!</h3>
                                <p className="text-sm text-gray-500 mt-2 max-w-md mx-auto">
                                    Your listing has been submitted for verification. You will be notified by email once it goes live.
                                </p>
                                <button onClick={() => { setSubmitted(false); setCurrentStep(1); }} className="mt-8 bg-primary-orange hover:bg-opacity-95 text-white font-medium py-2.5 px-6 rounded text-sm transition-colors">
                                    List Another Product
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                
                                {/* Step 1: Product Information */}
                                {currentStep === 1 && (
                                    <div className="space-y-6 animate-fade-in">
                                        <h3 className="text-lg font-bold text-gray-800 border-b pb-3">Basic Information</h3>
                                        
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className="flex flex-col gap-1.5">
                                                <label className="text-xs font-bold text-gray-700">Product Name <span className="text-red-500">*</span></label>
                                                <input
                                                    type="text"
                                                    name="productName"
                                                    value={formData.productName}
                                                    onChange={handleInputChange}
                                                    placeholder="Enter product name"
                                                    required
                                                    className="border border-gray-300 rounded px-3 py-2 text-sm focus:ring-1 focus:ring-primary-blue focus:border-primary-blue outline-none"
                                                />
                                            </div>

                                            <div className="flex flex-col gap-1.5">
                                                <label className="text-xs font-bold text-gray-700">Category <span className="text-red-500">*</span></label>
                                                <select
                                                    name="category"
                                                    value={formData.category}
                                                    onChange={handleInputChange}
                                                    required
                                                    className="border border-gray-300 rounded px-3 py-2 text-sm focus:ring-1 focus:ring-primary-blue focus:border-primary-blue outline-none bg-white"
                                                >
                                                    <option value="">Select Category</option>
                                                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                                                </select>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className="flex flex-col gap-1.5">
                                                <label className="text-xs font-bold text-gray-700">Brand <span className="text-red-500">*</span></label>
                                                <input
                                                    type="text"
                                                    name="brand"
                                                    value={formData.brand}
                                                    onChange={handleInputChange}
                                                    placeholder="e.g. Samsung, Apple, Sony..."
                                                    required
                                                    className="border border-gray-300 rounded px-3 py-2 text-sm focus:ring-1 focus:ring-primary-blue focus:border-primary-blue outline-none"
                                                />
                                            </div>

                                            <div className="flex flex-col gap-1.5">
                                                <label className="text-xs font-bold text-gray-700">Model / Item No. (Optional)</label>
                                                <input
                                                    type="text"
                                                    name="modelNumber"
                                                    value={formData.modelNumber}
                                                    onChange={handleInputChange}
                                                    placeholder="Enter model or item number"
                                                    className="border border-gray-300 rounded px-3 py-2 text-sm focus:ring-1 focus:ring-primary-blue focus:border-primary-blue outline-none"
                                                />
                                            </div>
                                        </div>

                                        <div className="flex flex-col gap-1.5">
                                            <label className="text-xs font-bold text-gray-700">Product Description <span className="text-red-500">*</span></label>
                                            <textarea
                                                name="description"
                                                value={formData.description}
                                                onChange={handleInputChange}
                                                rows="5"
                                                maxLength="1000"
                                                placeholder="Describe your product, its features, condition, usage, etc."
                                                required
                                                className="border border-gray-300 rounded px-3 py-2 text-sm focus:ring-1 focus:ring-primary-blue focus:border-primary-blue outline-none resize-none"
                                            />
                                            <span className="text-[10px] text-gray-400 text-right">{formData.description.length} / 1000</span>
                                        </div>

                                        {/* Key Features/Highlights list */}
                                        <div className="space-y-3">
                                            <label className="text-xs font-bold text-gray-700">Product Highlights (Key Features)</label>
                                            <div className="flex gap-2">
                                                <input
                                                    type="text"
                                                    name="newHighlight"
                                                    value={formData.newHighlight}
                                                    onChange={handleInputChange}
                                                    placeholder="Enter a key feature"
                                                    className="flex-1 border border-gray-300 rounded px-3 py-1.5 text-sm outline-none"
                                                />
                                                <button type="button" onClick={addHighlight} className="bg-primary-blue hover:bg-opacity-95 text-white font-medium px-4 py-1.5 rounded text-xs transition-all flex items-center gap-1 shadow-sm">
                                                    <AddIcon sx={{ fontSize: "16px" }} />
                                                    Add
                                                </button>
                                            </div>
                                            <div className="flex flex-wrap gap-2 pt-2">
                                                {formData.highlights.map((h, index) => (
                                                    <span key={index} className="bg-amber-50 border border-amber-200 text-xs font-medium text-amber-800 px-2.5 py-1 rounded-full flex items-center gap-1">
                                                        <DoneIcon sx={{ fontSize: "12px" }} />
                                                        {h}
                                                        <CloseIcon sx={{ fontSize: "14px" }} onClick={() => removeHighlight(index)} className="cursor-pointer text-amber-500 hover:text-amber-800" />
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Step 2: Product Details */}
                                {currentStep === 2 && (
                                    <div className="space-y-6 animate-fade-in">
                                        <h3 className="text-lg font-bold text-gray-800 border-b pb-3">Product Details</h3>
                                        
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            {/* Condition Radio Buttons */}
                                            <div className="space-y-3">
                                                <label className="text-xs font-bold text-gray-700">Product Condition <span className="text-red-500">*</span></label>
                                                <div className="flex flex-col gap-2">
                                                    {conditions.map(c => (
                                                        <label key={c} className="flex items-center gap-3 text-sm text-gray-700 cursor-pointer">
                                                            <input
                                                                type="radio"
                                                                name="condition"
                                                                value={c}
                                                                checked={formData.condition === c}
                                                                onChange={handleInputChange}
                                                                className="h-4 w-4 text-primary-blue focus:ring-primary-blue"
                                                            />
                                                            {c}
                                                        </label>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Warranty and Return Dropdowns */}
                                            <div className="space-y-4">
                                                <div className="flex flex-col gap-1.5">
                                                    <label className="text-xs font-bold text-gray-700">Warranty</label>
                                                    <select
                                                        name="warranty"
                                                        value={formData.warranty}
                                                        onChange={handleInputChange}
                                                        className="border border-gray-300 rounded px-3 py-2 text-sm outline-none bg-white"
                                                    >
                                                        <option value="">Select Warranty</option>
                                                        {warranties.map(w => <option key={w} value={w}>{w}</option>)}
                                                    </select>
                                                </div>

                                                <div className="flex flex-col gap-1.5">
                                                    <label className="text-xs font-bold text-gray-700">Return Policy</label>
                                                    <select
                                                        name="returnPolicy"
                                                        value={formData.returnPolicy}
                                                        onChange={handleInputChange}
                                                        className="border border-gray-300 rounded px-3 py-2 text-sm outline-none bg-white"
                                                    >
                                                        <option value="">Select Return Policy</option>
                                                        {returns.map(r => <option key={r} value={r}>{r}</option>)}
                                                    </select>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex flex-col gap-1.5">
                                            <label className="text-xs font-bold text-gray-700">Why are you selling? (Optional)</label>
                                            <textarea
                                                name="reasonForSelling"
                                                value={formData.reasonForSelling}
                                                onChange={handleInputChange}
                                                rows="3"
                                                maxLength="300"
                                                placeholder="Tell buyers why you are selling this product (optional)"
                                                className="border border-gray-300 rounded px-3 py-2 text-sm focus:ring-1 focus:ring-primary-blue focus:border-primary-blue outline-none resize-none"
                                            />
                                            <span className="text-[10px] text-gray-400 text-right">{formData.reasonForSelling.length} / 300</span>
                                        </div>

                                        {/* Custom Specifications table key-values */}
                                        <div className="space-y-3">
                                            <label className="text-xs font-bold text-gray-700">Specifications</label>
                                            <div className="flex gap-2">
                                                <input
                                                    type="text"
                                                    name="newSpecName"
                                                    value={formData.newSpecName}
                                                    onChange={handleInputChange}
                                                    placeholder="Specification Name (e.g. RAM)"
                                                    className="flex-1 border border-gray-300 rounded px-3 py-1.5 text-xs outline-none"
                                                />
                                                <input
                                                    type="text"
                                                    name="newSpecValue"
                                                    value={formData.newSpecValue}
                                                    onChange={handleInputChange}
                                                    placeholder="Specification Value (e.g. 8GB)"
                                                    className="flex-1 border border-gray-300 rounded px-3 py-1.5 text-xs outline-none"
                                                />
                                                <button type="button" onClick={addSpecification} className="bg-primary-blue hover:bg-opacity-95 text-white font-medium px-4 py-1.5 rounded text-xs transition-all flex items-center gap-1 shadow-sm">
                                                    <AddIcon sx={{ fontSize: "16px" }} />
                                                    Add
                                                </button>
                                            </div>

                                            <div className="flex flex-wrap gap-2 pt-2">
                                                {formData.specifications.map((spec, index) => (
                                                    <span key={index} className="bg-gray-100 border border-gray-200 text-xs font-medium text-gray-700 px-3 py-1 rounded-full flex items-center gap-1.5">
                                                        <span className="font-semibold text-gray-900">{spec.key}:</span>
                                                        <span>{spec.value}</span>
                                                        <CloseIcon sx={{ fontSize: "14px" }} onClick={() => removeSpecification(index)} className="cursor-pointer text-gray-400 hover:text-gray-700" />
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Step 3: Pricing & Stock */}
                                {currentStep === 3 && (
                                    <div className="space-y-6 animate-fade-in">
                                        <h3 className="text-lg font-bold text-gray-800 border-b pb-3">Pricing & Stock</h3>
                                        
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className="flex flex-col gap-1.5">
                                                <label className="text-xs font-bold text-gray-700">Price (INR) <span className="text-red-500">*</span></label>
                                                <input
                                                    type="number"
                                                    name="price"
                                                    value={formData.price}
                                                    onChange={handleInputChange}
                                                    placeholder="Enter selling price"
                                                    required
                                                    min="0"
                                                    className="border border-gray-300 rounded px-3 py-2 text-sm focus:ring-1 focus:ring-primary-blue focus:border-primary-blue outline-none"
                                                />
                                            </div>

                                            <div className="flex flex-col gap-1.5">
                                                <label className="text-xs font-bold text-gray-700">MRP (Optional)</label>
                                                <input
                                                    type="number"
                                                    name="mrp"
                                                    value={formData.mrp}
                                                    onChange={handleInputChange}
                                                    placeholder="Enter MRP"
                                                    min="0"
                                                    className="border border-gray-300 rounded px-3 py-2 text-sm focus:ring-1 focus:ring-primary-blue focus:border-primary-blue outline-none"
                                                />
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-4">
                                                <label className="text-xs font-bold text-gray-700">Discount (%)</label>
                                                <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs px-2.5 py-0.5 rounded font-bold">{formData.discount}% OFF</span>
                                            </div>
                                            
                                            <label className="flex items-center gap-2 text-xs font-bold text-gray-700 cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    name="negotiable"
                                                    checked={formData.negotiable}
                                                    onChange={handleInputChange}
                                                    className="h-4.5 w-4.5 rounded text-primary-blue border-gray-300 focus:ring-primary-blue"
                                                />
                                                Price is negotiable
                                            </label>
                                        </div>

                                        <div className="flex flex-col gap-1.5 max-w-[200px]">
                                            <label className="text-xs font-bold text-gray-700">Stock Quantity <span className="text-red-500">*</span></label>
                                            <input
                                                type="number"
                                                name="stock"
                                                value={formData.stock}
                                                onChange={handleInputChange}
                                                placeholder="Stock count"
                                                required
                                                min="1"
                                                className="border border-gray-300 rounded px-3 py-2 text-sm focus:ring-1 focus:ring-primary-blue focus:border-primary-blue outline-none"
                                            />
                                        </div>

                                        {/* Product Images Uploder */}
                                        <div className="space-y-3">
                                            <label className="text-xs font-bold text-gray-700">Product Images <span className="text-red-500">*</span></label>
                                            <p className="text-[10px] text-gray-400 mt-0.5">Upload clear images of your product. First image will be the cover image.</p>
                                            
                                            <div className="border-2 border-dashed border-gray-300 hover:border-primary-blue rounded p-6 flex flex-col items-center justify-center cursor-pointer transition-colors relative bg-gray-50/50">
                                                <input
                                                    type="file"
                                                    multiple
                                                    accept="image/*"
                                                    onChange={handleImageUpload}
                                                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                                                />
                                                <CloudUploadIcon className="text-gray-400" sx={{ fontSize: "40px" }} />
                                                <p className="text-xs text-gray-700 font-medium mt-2">
                                                    <span className="text-primary-blue underline">Click to upload</span> or drag and drop
                                                </p>
                                                <p className="text-[9px] text-gray-400 mt-1">PNG, JPG, JPEG (Max. 5MB each)</p>
                                            </div>

                                            {/* Preview Grid for uploaded items */}
                                            <div className="grid grid-cols-4 gap-2 pt-2">
                                                {Array.from({ length: 8 }).map((_, i) => (
                                                    <div key={i} className="aspect-square bg-gray-50 border border-gray-200 rounded flex items-center justify-center relative group overflow-hidden">
                                                        {formData.images[i] ? (
                                                            <>
                                                                <img src={formData.images[i]} alt="Upload preview" className="w-full h-full object-cover" />
                                                                <button type="button" onClick={() => removeImage(i)} className="absolute top-1 right-1 bg-black bg-opacity-65 text-white rounded-full p-0.5 hover:bg-opacity-80">
                                                                    <CloseIcon sx={{ fontSize: "12px" }} />
                                                                </button>
                                                            </>
                                                        ) : (
                                                            <div className="w-8 h-8 rounded border border-dashed border-gray-300 flex items-center justify-center text-gray-300 font-bold text-xs select-none">
                                                                {i + 1}
                                                            </div>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Step 4: Shipping & Delivery */}
                                {currentStep === 4 && (
                                    <div className="space-y-6 animate-fade-in">
                                        <h3 className="text-lg font-bold text-gray-800 border-b pb-3">Shipping & Delivery</h3>
                                        
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            {/* Checkbox settings */}
                                            <div className="space-y-3">
                                                <label className="text-xs font-bold text-gray-700">Delivery Options</label>
                                                <div className="flex flex-col gap-3">
                                                    <label className="flex items-center gap-2 text-xs font-bold text-gray-700 cursor-pointer">
                                                        <input
                                                            type="checkbox"
                                                            checked={formData.deliveryOptions.homeDelivery}
                                                            onChange={(e) => handleNestedChange("deliveryOptions", "homeDelivery", e.target.checked)}
                                                            className="h-4.5 w-4.5 rounded text-primary-blue border-gray-300 focus:ring-primary-blue"
                                                        />
                                                        Home Delivery
                                                    </label>
                                                    <label className="flex items-center gap-2 text-xs font-bold text-gray-700 cursor-pointer">
                                                        <input
                                                            type="checkbox"
                                                            checked={formData.deliveryOptions.pickup}
                                                            onChange={(e) => handleNestedChange("deliveryOptions", "pickup", e.target.checked)}
                                                            className="h-4.5 w-4.5 rounded text-primary-blue border-gray-300 focus:ring-primary-blue"
                                                        />
                                                        Pickup Available
                                                    </label>
                                                    <label className="flex items-center gap-2 text-xs font-bold text-gray-700 cursor-pointer">
                                                        <input
                                                            type="checkbox"
                                                            checked={formData.deliveryOptions.cod}
                                                            onChange={(e) => handleNestedChange("deliveryOptions", "cod", e.target.checked)}
                                                            className="h-4.5 w-4.5 rounded text-primary-blue border-gray-300 focus:ring-primary-blue"
                                                        />
                                                        Cash on Delivery (COD)
                                                    </label>
                                                </div>
                                            </div>

                                            {/* Shipping charges selection */}
                                            <div className="space-y-4">
                                                <div className="flex flex-col gap-1.5">
                                                    <label className="text-xs font-bold text-gray-700">Shipping Charges <span className="text-red-500">*</span></label>
                                                    <div className="flex flex-col gap-2">
                                                        {shippingMethods.map(m => (
                                                            <label key={m} className="flex items-center gap-3 text-sm text-gray-700 cursor-pointer">
                                                                <input
                                                                    type="radio"
                                                                    name="shippingCharges"
                                                                    value={m}
                                                                    checked={formData.shippingCharges === m}
                                                                    onChange={handleInputChange}
                                                                    className="h-4 w-4 text-primary-blue focus:ring-primary-blue"
                                                                />
                                                                {m}
                                                            </label>
                                                        ))}
                                                    </div>
                                                </div>

                                                <div className="flex flex-col gap-1.5">
                                                    <label className="text-xs font-bold text-gray-700">Estimated Delivery Time</label>
                                                    <select
                                                        name="deliveryTime"
                                                        value={formData.deliveryTime}
                                                        onChange={handleInputChange}
                                                        className="border border-gray-300 rounded px-3 py-2 text-sm outline-none bg-white"
                                                    >
                                                        <option value="">Select Delivery Time</option>
                                                        <option value="1-2 Days">1-2 Days</option>
                                                        <option value="3-5 Days">3-5 Days</option>
                                                        <option value="5-7 Days">5-7 Days</option>
                                                        <option value="7+ Days">7+ Days</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Pickup address section */}
                                        <div className="space-y-4 pt-4 border-t">
                                            <div className="flex justify-between items-center">
                                                <h4 className="font-bold text-gray-800 text-sm">Pickup Address</h4>
                                                <button type="button" className="text-primary-blue font-bold text-xs hover:underline flex items-center gap-1">
                                                    Use My Location
                                                </button>
                                            </div>
                                            
                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                                <div className="flex flex-col gap-1.5">
                                                    <label className="text-xs font-bold text-gray-700">Pincode <span className="text-red-500">*</span></label>
                                                    <input
                                                        type="text"
                                                        name="pincode"
                                                        value={formData.pincode}
                                                        onChange={handleInputChange}
                                                        placeholder="Enter pincode"
                                                        required
                                                        className="border border-gray-300 rounded px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-primary-blue focus:border-primary-blue"
                                                    />
                                                </div>
                                                <div className="flex flex-col gap-1.5">
                                                    <label className="text-xs font-bold text-gray-700">State <span className="text-red-500">*</span></label>
                                                    <input
                                                        type="text"
                                                        name="state"
                                                        value={formData.state}
                                                        onChange={handleInputChange}
                                                        placeholder="Enter state"
                                                        required
                                                        className="border border-gray-300 rounded px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-primary-blue focus:border-primary-blue"
                                                    />
                                                </div>
                                                <div className="flex flex-col gap-1.5">
                                                    <label className="text-xs font-bold text-gray-700">City <span className="text-red-500">*</span></label>
                                                    <input
                                                        type="text"
                                                        name="city"
                                                        value={formData.city}
                                                        onChange={handleInputChange}
                                                        placeholder="Enter city"
                                                        required
                                                        className="border border-gray-300 rounded px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-primary-blue focus:border-primary-blue"
                                                    />
                                                </div>
                                            </div>

                                            <div className="flex flex-col gap-1.5">
                                                <label className="text-xs font-bold text-gray-700">Address <span className="text-red-500">*</span></label>
                                                <textarea
                                                    name="address"
                                                    value={formData.address}
                                                    onChange={handleInputChange}
                                                    rows="3"
                                                    maxLength="200"
                                                    placeholder="Enter complete address"
                                                    required
                                                    className="border border-gray-300 rounded px-3 py-2 text-sm focus:ring-1 focus:ring-primary-blue focus:border-primary-blue outline-none resize-none"
                                                />
                                                <span className="text-[10px] text-gray-400 text-right">{formData.address.length} / 200</span>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Step 5: Preview & Submit */}
                                {currentStep === 5 && (
                                    <div className="space-y-6 animate-fade-in">
                                        <h3 className="text-lg font-bold text-gray-800 border-b pb-3">Preview Your Listing</h3>
                                        
                                        {/* Product Preview Card */}
                                        <div className="border border-gray-200 rounded p-4 flex flex-col md:flex-row gap-4 bg-gray-50/50">
                                            <div className="w-full md:w-4/12 aspect-square rounded border border-gray-200 overflow-hidden bg-white flex items-center justify-center relative">
                                                {formData.images[0] ? (
                                                    <img src={formData.images[0]} alt="Listing cover" className="w-full h-full object-cover" />
                                                ) : (
                                                    <div className="text-gray-300 font-medium text-xs">No Image Uploaded</div>
                                                )}
                                            </div>
                                            
                                            <div className="flex-1 space-y-2">
                                                <div className="flex items-center justify-between">
                                                    <span className="bg-amber-50 text-amber-800 border border-amber-200 font-bold text-[10px] px-2 py-0.5 rounded uppercase tracking-wider">
                                                        {formData.condition} Condition
                                                    </span>
                                                    <span className="text-xs text-gray-400 font-medium">Stock ({formData.stock} available)</span>
                                                </div>
                                                
                                                <h4 className="text-base font-bold text-gray-800">
                                                    {formData.productName || "Product Name Placeholder"}
                                                </h4>
                                                
                                                <p className="text-xs text-gray-400 font-medium">{formData.category || "Unassigned Category"}</p>
                                                
                                                <div className="flex items-baseline gap-2 pt-1 border-t">
                                                    <span className="text-lg font-black text-gray-900">
                                                        ₹{(formData.price || 0).toLocaleString()}
                                                    </span>
                                                    {formData.mrp && (
                                                        <span className="text-xs text-gray-400 line-through">
                                                            ₹{parseFloat(formData.mrp).toLocaleString()}
                                                        </span>
                                                    )}
                                                    {formData.discount > 0 && (
                                                        <span className="text-xs font-bold text-emerald-600">{formData.discount}% OFF</span>
                                                    )}
                                                </div>

                                                <div className="flex flex-col gap-1 text-[10px] text-gray-500 pt-2">
                                                    <span className="flex items-center gap-1"><DoneIcon sx={{ fontSize: "12px" }} className="text-emerald-500" /> Free Delivery</span>
                                                    <span className="flex items-center gap-1"><DoneIcon sx={{ fontSize: "12px" }} className="text-emerald-500" /> 3-5 Days Delivery</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="bg-amber-50 border border-amber-200 p-4 rounded text-xs text-amber-900 flex items-start gap-3">
                                            <InfoIcon className="text-amber-500" sx={{ fontSize: "18px" }} />
                                            <div>
                                                <span className="font-bold">Important Note:</span>
                                                <ul className="list-disc pl-4 space-y-1 mt-1 font-medium">
                                                    <li>Please ensure all details are correct before submitting.</li>
                                                    <li>Your product will be reviewed by our team before going live.</li>
                                                    <li>You will be notified via email/SMS once your product is approved.</li>
                                                </ul>
                                            </div>
                                        </div>

                                        <div className="pt-4 border-t">
                                            <label className="flex items-start gap-3 text-xs text-gray-600 font-medium cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    name="agreeTerms"
                                                    checked={formData.agreeTerms}
                                                    onChange={handleInputChange}
                                                    required
                                                    className="mt-0.5 h-4.5 w-4.5 rounded text-primary-blue border-gray-300 focus:ring-primary-blue"
                                                />
                                                <span>I agree to Cartiva's <span className="text-primary-blue underline">Terms & Conditions</span> and <span className="text-primary-blue underline">Seller Policy</span>.</span>
                                            </label>
                                        </div>
                                    </div>
                                )}

                                {/* Action Navigation Buttons */}
                                <div className="flex justify-between items-center pt-6 border-t">
                                    {currentStep > 1 ? (
                                        <button type="button" onClick={prevStep} className="flex items-center gap-1.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-bold px-5 py-2 rounded text-xs transition-colors">
                                            <ArrowBackIcon sx={{ fontSize: "14px" }} />
                                            Back
                                        </button>
                                    ) : (
                                        <button type="button" className="border border-gray-300 hover:bg-gray-50 text-gray-700 font-bold px-5 py-2 rounded text-xs transition-colors">
                                            Cancel
                                        </button>
                                    )}

                                    {currentStep < 5 ? (
                                        <button type="button" onClick={nextStep} className="flex items-center gap-1.5 bg-[#8BBB7A] hover:bg-opacity-95 text-white font-bold px-6 py-2.5 rounded text-xs transition-all shadow-sm">
                                            Next: {currentStep === 1 ? "Product Details" : currentStep === 2 ? "Pricing & Stock" : currentStep === 3 ? "Shipping & Delivery" : "Preview & Submit"}
                                            <ArrowForwardIcon sx={{ fontSize: "14px" }} />
                                        </button>
                                    ) : (
                                        <button type="submit" disabled={isSubmitting} className="bg-[#8BBB7A] hover:bg-opacity-95 text-white font-bold px-8 py-2.5 rounded text-xs transition-all shadow-sm disabled:opacity-50">
                                            {isSubmitting ? "Submitting..." : "Submit for Review"}
                                        </button>
                                    )}
                                </div>
                            </form>
                        )}
                    </div>

                    {/* Right Panel Summary Information */}
                    <div className="w-full lg:w-3/12 flex flex-col gap-6">
                        <div className="bg-white shadow-sm border border-gray-100 rounded p-6">
                            <h3 className="font-bold text-gray-800 text-sm border-b pb-3 mb-4">Listing Summary</h3>
                            
                            <ul className="space-y-4 text-xs font-semibold text-gray-500">
                                <li className="flex justify-between">
                                    <span>Product Name</span>
                                    <span className="text-gray-850 truncate max-w-[120px]">{formData.productName || "-"}</span>
                                </li>
                                <li className="flex justify-between">
                                    <span>Category</span>
                                    <span className="text-gray-850">{formData.category || "-"}</span>
                                </li>
                                <li className="flex justify-between">
                                    <span>Price</span>
                                    <span className="text-gray-850">{formData.price ? `₹${parseFloat(formData.price).toLocaleString()}` : "-"}</span>
                                </li>
                                <li className="flex justify-between">
                                    <span>Condition</span>
                                    <span className="text-gray-850">{formData.condition || "-"}</span>
                                </li>
                                <li className="flex justify-between">
                                    <span>Images</span>
                                    <span className="text-gray-850">{formData.images.length}</span>
                                </li>
                                <li className="flex justify-between">
                                    <span>Stock</span>
                                    <span className="text-gray-850">{formData.stock || "-"}</span>
                                </li>
                            </ul>

                            <div className="mt-6 space-y-2">
                                <button type="button" onClick={() => nextStep()} className="w-full bg-[#8BBB7A] hover:bg-opacity-95 text-white font-bold py-2.5 rounded text-xs transition-colors shadow-sm">
                                    Save & Continue
                                </button>
                                <button type="button" className="w-full border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold py-2.5 rounded text-xs transition-colors">
                                    Save as Draft
                                </button>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
};

export default SellProductWizard;
