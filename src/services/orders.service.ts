import axios from 'axios';

const api = axios.create({

    baseURL: 'http://localhost:3000',

});

api.interceptors.request.use(

    (config) => {

        const token =

            localStorage.getItem(
                'token'
            );

        if (token) {

            config.headers.Authorization =

                `Bearer ${token}`;

        }

        return config;

    }

);

export const createOrder = async (

    data: any

) => {

    return await api.post(

        '/orders',

        data

    );

};

export const getOrders = async () => {

    return await api.get(

        '/orders'

    );

};