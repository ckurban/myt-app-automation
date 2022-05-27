import axios from 'axios';

const AUTH_URL = process.env.AUTH_URL;

export const verifyEmailRequest = email => {
    const axiosInstance = axios.create();
    return axiosInstance.post(
        `${AUTH_URL}/verifyemail`, {
            'email': email,
            'state': 'login',
            'challenge': process.env.CHALLENGE
        }
    );
};

export const verifyOtp = otp => {
    const axiosInstance = axios.create();
    return axiosInstance.get(
        `${AUTH_URL}/verifyotp/${otp}`
    );
};

export const accessToken = (otp, deviceId) => {
    const axiosInstance = axios.create();
    return axiosInstance.post(
        `${AUTH_URL}/token`, {
            'verifier': process.env.VERIFIER,
            'otp': otp,
            'installation_handle': `${deviceId}${INSTALLATION_HANDLE}`
        }
    );
};

export const passcodeChallenge = (accessToken, deviceId) => {
    const axiosInstance = axios.create();
    return axiosInstance.post(
        `${AUTH_URL}/passcode/challenge`,
        {
            'access_token': accessToken,
            'installation_handle': `${deviceId}${INSTALLATION_HANDLE}`
        }
    );
};

export const passcodeLogin = (accessToken, challengeResponse, deviceId) => {
    const axiosInstance = axios.create();
    return axiosInstance.post(
        `${AUTH_URL}/passcode/login`,
        {
            'access_token': accessToken,
            'challenge_response': challengeResponse,
            'installation_handle': `${deviceId}${INSTALLATION_HANDLE}`
        }
    );
};

export const refreshToken = (refreshToken, deviceId) => {
    const axiosInstance = axios.create();
    return axiosInstance.post(
        `${AUTH_URL}/refresh`,
        {
            'refresh_token': refreshToken,
            'installation_handle': `${deviceId}${INSTALLATION_HANDLE}`
        }
    );
};
