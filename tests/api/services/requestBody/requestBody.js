const jwtReqBody = {
    getRequestBody: () => {
        return 'grant_type=' + envConfig.url.auth0 +
            '&realm=' + envConfig.token.realm +
            '&client_id=' + envConfig.token.clientId +
            '&audience=' + envConfig.url.baseUrl +
            '&username=' + envConfig.users.superClinician.username +
            '&passcode=' + envConfig.users.superClinician.password +
            '&scope=';
    }

};
module.exports = jwtReqBody;
