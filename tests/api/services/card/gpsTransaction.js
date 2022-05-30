import axios from 'axios';

const EHI_URL = process.env.EHI_URL;

const config = {
    headers: {'Content-Type': 'text/xml'}
};

export const gpsTransaction = xml => {
    const axiosInstance = axios.create();
    return axiosInstance.post(
        `${EHI_URL}/ws/ehi`,
        xml
        , config
    );
};
