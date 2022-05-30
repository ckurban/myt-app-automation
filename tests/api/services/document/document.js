import axios from 'axios';
import qs from 'qs';

const ROOT_URL = process.env.ROOT_URL;
const JUMIO_URL = process.env.JUMIO_URL;
const token = process.env.TOKEN;
const jwt = process.env.JWT;

const simpleConfig = {
    headers: {Authorization: `Bearer ${token}`}
};

const config = {
    headers: {Authorization: `Bearer ${jwt}`}
};

export const amlKycCheck = hayId => {
    const axiosInstance = axios.create();
    return axiosInstance.post(
        `${ROOT_URL}/v0/customers/${hayId}/onboarding/amlKycCheck/approval`,
        {
            'comments': 'KYC Check Approval'
        }, simpleConfig
    );
};

export const documentCheck = hayId => {
    const axiosInstance = axios.create();
    return axiosInstance.post(
        `${ROOT_URL}/v0/customers/${hayId}/onboarding/documentCheck/approval`,
        {
            'comments': 'Doc Check Approval'
        }, simpleConfig
    );
};

export const sanctionCheck = hayId => {
    const axiosInstance = axios.create();
    return axiosInstance.post(
        `${ROOT_URL}/v0/customers/${hayId}/onboarding/sanctionCheck/approval`,
        {
            'comments': 'Manually approved by Automation'
        }, config
    );
};

export const jumioCheck = uuid => {
    const axiosInstance = axios.create();
    return axiosInstance.post(
        `${JUMIO_URL}/v0/jumiojourneys/status`,
        qs.stringify({
            idScanStatus: 'SUCCESS',
            jumioIdScanReference: uuid,
            verificationStatus: 'APPROVED_VERIFIED'
        }),
        {
            'content-type': 'application/x-www-form-urlencoded;charset=utf-8'
        }
    );
};
