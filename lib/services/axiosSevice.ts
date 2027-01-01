import axios, { type AxiosRequestConfig } from "axios";
import { AppConfig } from "../config/AppConfig";

const axiosClient = axios.create({
  baseURL: AppConfig.apiUrl as string,
  timeout: 30000,
  timeoutErrorMessage: "Sorry! The server did not respond in time...",
  responseType: "json",
  responseEncoding: "utf-8",
  //
  headers: {
    "Content-Type": "application/json",
  },
  // allowAbsoluteUrls: true
  withCredentials: AppConfig.environment === "dev" ? false : true, // client store cookies share server
});

// interceptors

// export const postRequest = async (url: string, payload: Record<string, string|number>, config:Record<string, string|boolean>={}) => {
export const postRequest = async (
  url: string,
  payload: Record<string, string | number>,
  config: AxiosRequestConfig = {},
) => {
  const detail = await axiosClient.post(url, payload, config);
  return detail.data;
};

export const putRequest = async (
  url: string,
  payload: Record<string, string | number>,
  config: AxiosRequestConfig = {},
) => {
  const detail = await axiosClient.put(url, payload, config);
  return detail.data;
};

export const patchRequest = async (
  url: string,
  payload: Record<string, string | number>,
  config: AxiosRequestConfig = {},
) => {
  const detail = await axiosClient.patch(url, payload, config);
  return detail.data;
};

export const getRequest = async (url: string, config: AxiosRequestConfig={}) => {
  const detail = await axiosClient.get(url, config);
  return detail.data;
};

export const deleteRequest = async (
  url: string,
  config: AxiosRequestConfig = {},
) => {
  const detail = await axiosClient.delete(url, config);
  return detail.data;
};

export default axiosClient;
