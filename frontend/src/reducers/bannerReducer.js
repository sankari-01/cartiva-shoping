import {
    ALL_BANNERS_REQUEST,
    ALL_BANNERS_SUCCESS,
    ALL_BANNERS_FAIL,
    NEW_BANNER_REQUEST,
    NEW_BANNER_SUCCESS,
    NEW_BANNER_RESET,
    NEW_BANNER_FAIL,
    DELETE_BANNER_REQUEST,
    DELETE_BANNER_SUCCESS,
    DELETE_BANNER_RESET,
    DELETE_BANNER_FAIL,
    CLEAR_ERRORS
} from '../constants/bannerConstants';

export const bannersReducer = (state = { banners: [] }, action) => {
    switch (action.type) {
        case ALL_BANNERS_REQUEST:
            return {
                ...state,
                loading: true,
            };
        case ALL_BANNERS_SUCCESS:
            return {
                loading: false,
                banners: action.payload,
            };
        case ALL_BANNERS_FAIL:
            return {
                loading: false,
                error: action.payload,
            };
        case CLEAR_ERRORS:
            return {
                ...state,
                error: null,
            };
        default:
            return state;
    }
};

export const newBannerReducer = (state = { banner: {} }, action) => {
    switch (action.type) {
        case NEW_BANNER_REQUEST:
            return {
                ...state,
                loading: true,
            };
        case NEW_BANNER_SUCCESS:
            return {
                loading: false,
                success: action.payload.success,
                banner: action.payload.banner,
            };
        case NEW_BANNER_FAIL:
            return {
                ...state,
                loading: false,
                error: action.payload,
            };
        case NEW_BANNER_RESET:
            return {
                ...state,
                success: false,
            };
        case CLEAR_ERRORS:
            return {
                ...state,
                error: null,
            };
        default:
            return state;
    }
};

export const bannerReducer = (state = {}, action) => {
    switch (action.type) {
        case DELETE_BANNER_REQUEST:
            return {
                ...state,
                loading: true,
            };
        case DELETE_BANNER_SUCCESS:
            return {
                ...state,
                loading: false,
                isDeleted: action.payload,
            };
        case DELETE_BANNER_FAIL:
            return {
                ...state,
                loading: false,
                error: action.payload,
            };
        case DELETE_BANNER_RESET:
            return {
                ...state,
                isDeleted: false,
            };
        case CLEAR_ERRORS:
            return {
                ...state,
                error: null,
            };
        default:
            return state;
    }
};
