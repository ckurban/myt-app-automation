import axios from 'axios';

const ROOT_URL = process.env.ROOT_URL;
const token = process.env.TOKEN;
const jwt = process.env.JWT;

const simpleConfig = {
    headers: {Authorization: `Bearer ${token}`}
};

const config = {
    headers: {Authorization: `Bearer ${jwt}`}
};

export const topUpAccountById = (accountId, amountInAud, senderName, description = 'Automation Top Up', sourceBankAccountNumber = '12345678', sourceBankAccountBsb = '636636', isAdvice = true, paymentRailType = 'CUSCAL_NPP') => {
    const axiosInstance = axios.create();
    return axiosInstance.post(
        `${ROOT_URL}/v0/accounts/${accountId}/top-up`,
        {
            'amountInAud': amountInAud,
            'description': description,
            'isAdvice': isAdvice,
            'paymentRailType': paymentRailType,
            'senderName': senderName,
            'sourceBankAccountBsb': sourceBankAccountBsb,
            'sourceBankAccountNumber': sourceBankAccountNumber
        }, config
    );
};

export const getCardByAccountId = accountId => {
    const axiosInstance = axios.create();
    return axiosInstance.get(
        `${ROOT_URL}/v0/accounts/${accountId}/cards`, simpleConfig
    );
};
