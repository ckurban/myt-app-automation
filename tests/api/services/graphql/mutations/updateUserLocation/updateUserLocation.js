import axios from 'axios';
import {print} from 'graphql';
import gql from 'graphql-tag';

const API_URL = process.env.API_URL;

const UPDATE_USER_LOCATION_MUTATION = gql`
  mutation updateUserLocation($countryCode: String!) {
    updateUserLocation(countryCode: $countryCode)
  }
`;

export const updateUserLocation = (accessToken, countryCode) => {
    const axiosInstance = axios.create();
    return axiosInstance.post(
        `${API_URL}/graphql`,
        {
            query: print(UPDATE_USER_LOCATION_MUTATION),
            variables: {
                countryCode: countryCode
            },
        }, {
            headers: {Authorization: `Bearer ${accessToken}`}
        }
    );
};
