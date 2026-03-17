import {
    SERVICE_LIST_REQUEST,
    SERVICE_LIST_SUCCESS,
    SERVICE_LIST_FAIL
} from '../Constants/serviceConstants';

export const serviceListReducer = (state = { loading: false, services: [] }, action) => {
    switch (action.type) {
        case SERVICE_LIST_REQUEST:
            return { loading: true, services: [] }
        case SERVICE_LIST_SUCCESS:
            return { loading: false, services: action.payload }
        case SERVICE_LIST_FAIL:
            return { loading: false, error: action.payload }
        default:
            return state
    }
}