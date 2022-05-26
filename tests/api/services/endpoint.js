// TODO:do we need this
// import apiClient from '../apiClient';
// import fs from 'fs';
// import helper from '../../utils/helper';
// import moment from "moment";

// const endpoint = {

//     approveSanctionCheck: (body = process.env.API_SANCTION_CHECK_BODY) => {
//         const url = process.env.DEV_OPS + process.env.API_SANCTION_CHECK_ENDPOINT;
//         const header = apiClient.headerWithToken();
//         return apiClient.makeRequest(url, header, 'POST', body, 200);
//     },

//     topUpAccountViaMambu: (amount) => {
//         helper.setToken(process.env.MAMBU_TOKEN);
//         const url = process.env.MAMBU_SANDBOX + process.env.MAMBU_DEPOSITS;
//         const header = apiClient.headerWithToken('Basic ' + process.env.MAMBU_TOKEN,null,'application/vnd.mambu.v2+json');
//         let format = moment().format().toString();
//         let body = fs.readFileSync('./tests/api/services/requestBody/manualTopUpViaMambu.json', 'utf8');
//         body = JSON.parse(body);
//         body.externalId = format.replace(/[:+]/g, "-");
//         body.amount = parseInt(amount);

//         return apiClient.makeRequest(url, header, 'POST', body, 201);
//     },

//     topUpAccountViaAppianAdaptor: (sender, amount) => {
//         const url = process.env.DEV_OPS + process.env.API_ACCOUNT_TOP_UP;
//         const header = apiClient.headerWithToken('Bearer ' + process.env.HEADER_TOKEN);
//         let body = fs.readFileSync('./tests/api/services/requestBody/manualTopUpViaAppianAdaptor.json', 'utf8');
//         body = JSON.parse(body);
//         body.amountInAud = parseInt(amount);
//         body.senderName = sender;

//         return apiClient.makeRequest(url, header, 'POST', body, 200);
//     },

//     makeEverydayPurchase: (amount, month) => {
//         if (parseInt(month)=== 0 ){

//         } else {

//         }
//         const url = process.env.DEV_OPS + process.env.API_TRANSACTION;
//         const header = apiClient.headerWithToken('Bearer ' + process.env.HEADER_TOKEN, 'text/xml');
//         let body = fs.readFileSync('./tests/api/services/requestBody/postEverydayTransaction.xml', 'utf8');

//         return apiClient.makeRequest(url, header, 'POST', body, 200);
//     },

// };

// module.exports = endpoint;
