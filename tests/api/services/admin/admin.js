import axios from 'axios';

const ROOT_URL = process.env.ROOT_URL;
const token = process.env.TOKEN;

const simpleConfig = {
    headers: {Authorization: `Bearer ${token}`}
};

export const logout = userEmail => {
    const axiosInstance = axios.create();
    return axiosInstance.post(
        `${ROOT_URL}/v0/admin/user/logout`,
        {
            'email': userEmail
        }, simpleConfig
    );
};
