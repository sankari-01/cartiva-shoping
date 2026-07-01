import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSnackbar } from 'notistack';
import { clearErrors, getBanners, createBanner, deleteBanner } from '../../actions/bannerAction';
import { NEW_BANNER_RESET, DELETE_BANNER_RESET } from '../../constants/bannerConstants';
import MetaData from '../Layouts/MetaData';
import BackdropLoader from '../Layouts/BackdropLoader';
import Dashboard from './Dashboard';
import DeleteIcon from '@mui/icons-material/Delete';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

const BannerManager = () => {

    const dispatch = useDispatch();
    const { enqueueSnackbar } = useSnackbar();

    const { banners, error } = useSelector((state) => state.banners);
    const { loading: newLoading, success, error: newError } = useSelector((state) => state.newBanner);
    const { loading: deleteLoading, isDeleted, error: deleteError } = useSelector((state) => state.banner);

    const [image, setImage] = useState("");
    const [imagePreview, setImagePreview] = useState("");

    useEffect(() => {
        dispatch(getBanners());

        if (error) {
            enqueueSnackbar(error, { variant: "error" });
            dispatch(clearErrors());
        }
        if (newError) {
            enqueueSnackbar(newError, { variant: "error" });
            dispatch(clearErrors());
        }
        if (deleteError) {
            enqueueSnackbar(deleteError, { variant: "error" });
            dispatch(clearErrors());
        }
        if (success) {
            enqueueSnackbar("Banner Uploaded Successfully", { variant: "success" });
            dispatch({ type: NEW_BANNER_RESET });
            setImage("");
            setImagePreview("");
            dispatch(getBanners());
        }
        if (isDeleted) {
            enqueueSnackbar("Banner Deleted Successfully", { variant: "success" });
            dispatch({ type: DELETE_BANNER_RESET });
            dispatch(getBanners());
        }
    }, [dispatch, error, newError, deleteError, success, isDeleted, enqueueSnackbar]);

    const handleBannerUpload = (e) => {
        e.preventDefault();
        if (!image) {
            enqueueSnackbar("Please select an image", { variant: "warning" });
            return;
        }
        dispatch(createBanner({ image }));
    };

    const handleDataChange = (e) => {
        const reader = new FileReader();
        reader.onload = () => {
            if (reader.readyState === 2) {
                setImagePreview(reader.result);
                setImage(reader.result);
            }
        };
        reader.readAsDataURL(e.target.files[0]);
    };

    const handleDeleteBanner = (id) => {
        if (window.confirm("Are you sure you want to delete this banner?")) {
            dispatch(deleteBanner(id));
        }
    };

    return (
        <Dashboard activeTab={6}>
            <MetaData title="Admin Banners | Cartiva" />

            {(newLoading || deleteLoading) && <BackdropLoader />}

            <div className="flex flex-col gap-6 w-full">
                
                {/* Heading */}
                <div className="flex justify-between items-center border-b pb-4">
                    <h1 className="text-2xl font-bold uppercase text-gray-800 tracking-wide">Manage Banners</h1>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* Upload Banner Section */}
                    <div className="bg-white rounded-xl shadow-md p-6 h-fit border border-gray-100 lg:col-span-1">
                        <h2 className="text-lg font-bold text-gray-800 mb-4 uppercase tracking-wider border-b pb-2">Upload New Banner</h2>
                        <form onSubmit={handleBannerUpload} className="flex flex-col gap-4">
                            
                            <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-primary-blue transition-colors cursor-pointer relative bg-gray-50">
                                <input 
                                    type="file" 
                                    accept="image/*" 
                                    onChange={handleDataChange} 
                                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                                    required
                                />
                                {imagePreview ? (
                                    <img src={imagePreview} alt="Preview" className="max-h-36 object-contain rounded" />
                                ) : (
                                    <div className="flex flex-col items-center gap-2 text-gray-500">
                                        <CloudUploadIcon sx={{ fontSize: 40 }} />
                                        <span className="text-sm font-semibold">Choose Banner Image</span>
                                        <span className="text-xs text-gray-400">16:4 aspect ratio recommended</span>
                                    </div>
                                )}
                            </div>

                            <button 
                                type="submit" 
                                className="w-full bg-primary-orange text-white py-3 rounded-lg font-bold shadow hover:shadow-lg transition-shadow uppercase tracking-wider"
                                disabled={newLoading}
                            >
                                {newLoading ? "Uploading..." : "Upload Banner"}
                            </button>
                        </form>
                    </div>

                    {/* Active Banners List */}
                    <div className="bg-white rounded-xl shadow-md p-6 lg:col-span-2 border border-gray-100">
                        <h2 className="text-lg font-bold text-gray-800 mb-4 uppercase tracking-wider border-b pb-2">Active Banners ({banners ? banners.length : 0})</h2>
                        
                        {banners && banners.length === 0 ? (
                            <div className="text-center py-12 text-gray-500 font-medium">
                                No active dynamic banners. The website is currently displaying the 5 default fallback category banners.
                            </div>
                        ) : (
                            <div className="flex flex-col gap-4 max-h-[500px] overflow-y-auto pr-2">
                                {banners && banners.map((banner) => (
                                    <div key={banner._id} className="flex items-center gap-4 p-3 border rounded-lg hover:shadow-md transition-shadow relative bg-gray-50 group">
                                        <div className="w-4/5 h-20 rounded overflow-hidden bg-white border">
                                            <img src={banner.image.url} alt="Banner" className="w-full h-full object-contain" />
                                        </div>
                                        <div className="flex-1 flex justify-end pr-2">
                                            <button 
                                                onClick={() => handleDeleteBanner(banner._id)} 
                                                className="bg-red-100 hover:bg-red-500 hover:text-white text-red-600 p-2.5 rounded-full transition-colors shadow-sm"
                                                title="Delete Banner"
                                            >
                                                <DeleteIcon fontSize="small" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </Dashboard>
    );
};

export default BannerManager;
