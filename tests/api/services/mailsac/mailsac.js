import axios from 'axios';

const token = process.env.MAILSAC_KEY;


const config = {
    headers: {"Mailsac-Key": `${token}`}
};

export const getMessageById = (email, messageId) => {
    const axiosInstance = axios.create();
    return axiosInstance.get(
        `https://mailsac.com/api/addresses/${email}/messages/${messageId}`, config
    );
};


export const getMessages = (email) => {
    const axiosInstance = axios.create();
    return axiosInstance.get(
        `https://mailsac.com/api/addresses/${email}/messages`, config
    );
};