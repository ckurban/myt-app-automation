import client from 'request-promise';
import helper from '../utils/helper';
import {expect} from 'chai';

const apiClient = {


    header: () => {

        return {
            'Content-Type': 'application/json',
        };
    },

    headerWithToken: (token, contentType, accept) => {

        if (typeof token === 'undefined' || token === null) {
            token = helper.getToken();
        }

        if (typeof contentType === 'undefined' || contentType === null) {
            contentType = '"Content-Type": "application/json"';
        }
        return {
            accept,
            contentType,
            'Authorization': token
        };
    },

    makeRequest: async (url, header, method, body, statusCode, json = true, auth = false) => {

        if (typeof body === 'undefined' || body === null) {
            body = '';
        }
        let options = {
            uri: url,
            headers: header,
            method: method,
            body: body,
            json: json,
            auth: auth,
            time: true,
            rejectUnauthorized: false,
            resolveWithFullResponse: true,
        };
        console.log(' === REQUEST ====', options);

        return await client(options)
            .then(function (response) {
                // if (typeof statusCode !== null || typeof statusCode !== 'undefined') {
                console.log('========= RESPONSE CODE =======', response.statusCode);
                expect(response.statusCode).to.equal(statusCode);
                // }
                return response.body;
            })
            .catch(function (err) {
                logger.error(`API Error : ${err}`);
            });
    }
};

module.exports = apiClient;
