import axios from 'axios';

export const registerUser =
    async (data: any) => {

        const response =
            await api.post(

                '/auth/register',

                data

            );

        return response.data;

    };