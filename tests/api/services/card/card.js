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

export const blockCardById = cardId => {
    const axiosInstance = axios.create();
    return axiosInstance.post(
        `${ROOT_URL}/v0/cards/${cardId}/block`,
        // TODO: remove hard coded string
        {
            'reason': 'Card has been blocked by Automation'
        }, simpleConfig
    );
};

export const unblockCardById = cardId => {
    const axiosInstance = axios.create();
    return axiosInstance.post(
        `${ROOT_URL}/v0/cards/${cardId}/unblock`,
        // TODO: remove hard coded string
        {
            'reason': 'Card Unblocked by Automation'
        }, simpleConfig
    );
};

export const freezeCardById = cardId => {
    const axiosInstance = axios.create();
    return axiosInstance.post(
        `${ROOT_URL}/v0/cards/${cardId}/freeze`,
        // TODO: remove hard coded string
        {
            'reason': 'Card been freezed by Automation'
        }, simpleConfig
    );
};

export const unfreezeCardById = cardId => {
    const axiosInstance = axios.create();
    return axiosInstance.post(
        `${ROOT_URL}/v0/cards/${cardId}/unfreeze`,
        // TODO: remove hard coded string
        {
            'reason': 'Card Unfrozen by Automation'
        }, config
    );
};
