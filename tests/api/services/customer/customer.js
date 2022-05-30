import axios from 'axios';

const ROOT_URL = process.env.ROOT_URL;
const token = process.env.TOKEN;
const jwt = process.env.JWT;
const GOOGLE_PAY_MOCK_URL = process.env.GOOGLE_PAY_MOCK_URL;

const simpleConfig = {
    headers: {Authorization: `Bearer ${token}`}
};

const config = {
    headers: {Authorization: `Bearer ${jwt}`}
};

export const searchCustomerByEmail = customerEmail => {
    const axiosInstance = axios.create();
    return axiosInstance.post(
        `${ROOT_URL}/v0/customers/search/email`,
        {
            'email': customerEmail
        }, config
    );
};

export const getAccountByHayId = hayId => {
    const axiosInstance = axios.create();
    return axiosInstance.get(
        `${ROOT_URL}/v0/customers/${hayId}/accounts`, simpleConfig
    );
};

export const getaccountNumberByCustomerId = hayId => {
    const axiosInstance = axios.create();
    return axiosInstance.get(
        `${ROOT_URL}/v0/customers/${hayId}/accounts`, simpleConfig
    );
};
export const getMobileNumberByCustomerId = hayId => {
    const axiosInstance = axios.create();
    return axiosInstance.get(
        `${ROOT_URL}/v0/customers/${hayId}`, simpleConfig
    );
};

export const getAddressByCustomerId = hayId => {
    const axiosInstance = axios.create();
    return axiosInstance.get(
        `${ROOT_URL}/v0/customers/${hayId}`, simpleConfig
    );
};

export const deleteGooglePayMock = cardToken => {
    return axios.delete(
        `${GOOGLE_PAY_MOCK_URL}/${cardToken}`, {
            data: {},
            headers: {
                'Content-Type': 'application/json',
            },
        });
};
