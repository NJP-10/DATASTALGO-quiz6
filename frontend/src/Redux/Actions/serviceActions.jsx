import axios from 'axios'
import {
    SERVICE_LIST_REQUEST,
    SERVICE_LIST_SUCCESS,
    SERVICE_LIST_FAIL
} from '../Constants/serviceConstants';

const API_BASE_URL = 'http://localhost:8000/api';

export const listServices = () => async (dispatch) => {
    try {
        dispatch({ type: SERVICE_LIST_REQUEST })
        const { data } = await axios.get(`${API_BASE_URL}/services/`)
        dispatch({
            type: SERVICE_LIST_SUCCESS,
            payload: data
        })
    } catch (error) {
        dispatch({
            type: SERVICE_LIST_FAIL,
            payload: error.response?.data?.message || error.message || 'Failed to fetch services',
        })
    }
}