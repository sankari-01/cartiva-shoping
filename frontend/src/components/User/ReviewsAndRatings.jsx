import Sidebar from './Sidebar';
import MetaData from '../Layouts/MetaData';
import StarIcon from '@mui/icons-material/Star';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

const reviewsPendingData = [
    {
        id: 'p1',
        name: 'Wagwanfly Jewellery, Showpiece Gift Set',
        image: 'https://rukminim2.flixcart.com/image/150/150/xif0q/showpiece-figurine/q/k/x/5-5-wagwanfly-jewellery-original-imaghrgugymgzjzh.jpeg?q=70',
    },
    {
        id: 'p2',
        name: 'R A Enterprises Alloy Copper Maroon Jewellery Set',
        image: 'https://rukminim2.flixcart.com/image/150/150/xif0q/jewellery-set/i/2/k/r-a-enterprises-original-imaghsj2guf2n3f2.jpeg?q=70',
    }
];

const ReviewsAndRatings = () => {
    return (
        <>
            <MetaData title="My Reviews & Ratings | ShopWave" />
            <main className="w-full mt-16" style={{ background: '#F8FAFC', minHeight: '100vh' }}>
                <div className="flex gap-4 sm:w-11/12 sm:mt-4 m-auto pb-8">
                    <Sidebar activeTab="reviews" />
                    
                    <div className="flex-1 flex flex-col gap-4">
                        {/* Upper Section - Empty Reviews */}
                        <div className="bg-white rounded-sm shadow-sm p-8 text-center flex flex-col items-center justify-center min-h-[300px]">
                            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                                <ErrorOutlineIcon className="text-gray-400" style={{ fontSize: 32 }} />
                            </div>
                            <h3 className="text-lg font-bold text-gray-800 mb-1">No Reviews & Ratings</h3>
                            <p className="text-sm text-gray-500">You have not rated or reviewed any product yet!</p>
                        </div>

                        {/* Lower Section - Orders Pending Review */}
                        <div className="bg-white rounded-sm shadow-sm p-6">
                            <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider mb-5">Orders you might be interested reviewing</h3>
                            
                            <div className="flex flex-col gap-5">
                                {reviewsPendingData.map(item => (
                                    <div key={item.id} className="flex gap-4 items-center border-b pb-4 last:border-0 last:pb-0" style={{ borderColor: '#F0F0F0' }}>
                                        <img 
                                            src={item.image} 
                                            alt={item.name} 
                                            className="w-16 h-16 object-contain border p-1 rounded" 
                                            style={{ borderColor: '#E5E7EB' }}
                                        />
                                        <div className="flex-1">
                                            <h4 className="text-sm text-gray-700 font-medium hover:text-blue-600 cursor-pointer">{item.name}</h4>
                                            
                                            <div className="flex items-center gap-1.5 mt-2">
                                                {[1, 2, 3, 4, 5].map(star => (
                                                    <StarIcon 
                                                        key={star} 
                                                        className="text-gray-200 hover:text-yellow-400 cursor-pointer transition-colors" 
                                                        style={{ fontSize: 20 }}
                                                    />
                                                ))}
                                            </div>
                                            <a href="#write" className="text-xs text-blue-600 hover:underline mt-1 inline-block font-semibold">Write a Review</a>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
};

export default ReviewsAndRatings;
