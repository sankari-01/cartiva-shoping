import axios from 'axios';
import {
    ALL_BANNERS_REQUEST,
    ALL_BANNERS_SUCCESS,
    ALL_BANNERS_FAIL,
    NEW_BANNER_REQUEST,
    NEW_BANNER_SUCCESS,
    NEW_BANNER_FAIL,
    DELETE_BANNER_REQUEST,
    DELETE_BANNER_SUCCESS,
    DELETE_BANNER_FAIL,
    CLEAR_ERRORS
} from '../constants/bannerConstants';

// Get All Banners
export const getBanners = () => async (dispatch) => {
    try {
        dispatch({ type: ALL_BANNERS_REQUEST });

        const { data } = await axios.get('/api/v1/banners');

        dispatch({
            type: ALL_BANNERS_SUCCESS,
            payload: data.banners,
        });
    } catch (error) {
        dispatch({
            type: ALL_BANNERS_FAIL,
            payload: error.response.data.message,
        });
    }
};

// Create Banner
export const createBanner = (bannerData) => async (dispatch) => {
    try {
        dispatch({ type: NEW_BANNER_REQUEST });

        const config = {
            headers: { "Content-Type": "application/json" },
        };

        const { data } = await axios.post('/api/v1/admin/banner/new', bannerData, config);

        dispatch({
            type: NEW_BANNER_SUCCESS,
            payload: data,
        });
    } catch (error) {
        dispatch({
            type: NEW_BANNER_FAIL,
            payload: error.response.data.message,
        });
    }
};

// Delete Banner
export const deleteBanner = (id) => async (dispatch) => {
    try {
        dispatch({ type: DELETE_BANNER_REQUEST });

        const { data } = await axios.delete(`/api/v1/admin/banner/${id}`);

        dispatch({
            type: DELETE_BANNER_SUCCESS,
            payload: data.success,
        });
    } catch (error) {
        dispatch({
            type: DELETE_BANNER_FAIL,
            payload: error.response.data.message,
        });
    }
};

// Clear Errors
export const clearErrors = () => async (dispatch) => {
    dispatch({ type: CLEAR_ERRORS });
};
