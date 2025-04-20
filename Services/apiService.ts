import AsyncStorage from '@react-native-async-storage/async-storage';
import axios, { AxiosRequestConfig } from "axios";

const service = axios.create({
    baseURL: "",  
    headers: {
        //headers will come here
        'Content-Type': 'application/json',
    }
})


service.interceptors.request.use(
    async (config) => {
        const token = await AsyncStorage.getItem('token');
        if (token && config.headers) {
            console.log("found token: ", token);
            config.headers.set('Authorization', `Bearer ${token}`);
        }
        return config;
    },
    (error) => {
        console.error("Error in request interceptor:", error);
        return Promise.reject(error);
    }
);

service.interceptors.response.use();

export const postResquest = async (url: string, data?: any, config: AxiosRequestConfig={}) => {
    try{
        console.log(`Calling postRequest common method.url: ${url}, data: ${data}, config: ${config}`)
        const response = await service.post(url, data, config);
        return response;

    }catch(error){
        console.log("error while creating post request", error);
        throw error;
    }
}

export const getResquest = async (url: string, config: AxiosRequestConfig={}) => {
    try{
        console.log(`Calling getRequest common method.url: ${url}`)
        const response = await service.get(url, config);
        return response;

    }catch(error: any){
        if (error.response) {
            console.log('Error response:', error.response.data);
        } else {
            console.log('Error details:', error.message);
        }
        throw error;
    }
}