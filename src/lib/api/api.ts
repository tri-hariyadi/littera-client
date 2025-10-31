import Axios, { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';
import { toast } from 'react-toastify';

import { IApi, IApiRequestParams } from '@/lib/api/types';
import { isClientSide } from '@/lib/utils';

class Api {
  private instance = Axios.create({ timeout: 60000, baseURL: 'http://localhost:8080/api/v1', withCredentials: true });

  private isRefreshing = false;
  private failedQueue: Any[] = [];
  private axiosInterceptor: number = 0;

  private processQueue = (error: Any) => {
    this.failedQueue.forEach((prom) => {
      if (!error) {
        prom.resolve();
      } else {
        prom.reject(error);
      }
    });
    this.failedQueue = [];
  };

  constructor() {
    if (!this.axiosInterceptor || this.axiosInterceptor === 0) {
      this.instance.interceptors.request.use(async (config) => {
        if (!isClientSide()) {
          const { cookies } = await import('next/headers');
          const c = await cookies();
          const cookiesString = c
            .getAll()
            .map((item) => `${item.name}=${item.value}`)
            .join('; ');
          // @ts-ignore
          config.headers = {
            ...config.headers,
            Cookie: cookiesString
          };
        }

        return config;
      });

      this.axiosInterceptor = this.instance.interceptors.response.use(
        (response) => response,
        async (error) => {
          const originalRequest = error.config as AxiosRequestConfig & { _retry: boolean };
          const status = error.response?.status;

          if (
            status === 401 &&
            !originalRequest._retry &&
            isClientSide() &&
            !originalRequest.url?.includes('/auth/refresh-token')
          ) {
            if (this.isRefreshing) {
              return new Promise((resolve, reject) => {
                this.failedQueue.push({ resolve, reject });
              })
                .then(() => {
                  return this.instance(originalRequest);
                })
                .catch((err) => {
                  return Promise.reject(err);
                });
            }

            originalRequest._retry = true;
            this.isRefreshing = true;

            try {
              await this.instance({ method: 'get', url: '/auth/refresh-token' });
              this.processQueue(null);
              return this.instance(originalRequest);
            } catch (err) {
              this.processQueue(err);
              return Promise.reject(err);
            } finally {
              this.isRefreshing = false;
            }
          }

          return Promise.reject(error);
        }
      );
    }
  }

  public ejectInterceptor() {
    if (this.axiosInterceptor || this.axiosInterceptor !== 0) {
      this.instance.interceptors.response.eject(this.axiosInterceptor);
      this.axiosInterceptor = 0;
    }
  }

  public getInstance() {
    return this.instance;
  }

  private request = async <T>(config: AxiosRequestConfig, params: IApiRequestParams): Promise<IApi<T>['Response']> => {
    const { isErrorless } = params;

    try {
      const data: AxiosResponse<IApi<T>['Response']> = await this.instance(config);
      return data.data;
    } catch (err) {
      const error = err as AxiosError<IApi['Response'] & T>;
      const data = error?.response?.data;
      if (!isErrorless && data?.message) toast?.error?.(data.message);
      console.log('AXIOS', error, error?.response?.status);
      return {
        errors: data?.errors,
        message: data?.message || '',
        status: data?.status || false
      };
      // throw err;
    }
  };

  public get = async <T>(params: IApiRequestParams) => {
    const { url, payload } = params;
    const config: AxiosRequestConfig = {
      method: 'get',
      url,
      params: payload || undefined
      // baseURL: 'http://127.0.0.1:8080/api/v1',
    };

    return this.request<T>(config, params);
  };

  public patch = async <T>(params: IApiRequestParams) => {
    const { url, payload, isMultipart, data } = params;
    const config: AxiosRequestConfig = {
      method: 'patch',
      url,
      params: payload || undefined,
      data,
      headers: isMultipart ? { 'Content-Type': 'multipart/form-data' } : undefined
    };

    return this.request<T>(config, params);
  };

  public put = async <T>(params: IApiRequestParams) => {
    const { url, payload, isMultipart, headers } = params;
    const config: AxiosRequestConfig = {
      method: 'put',
      url,
      data: payload || undefined,
      headers: isMultipart ? { 'Content-Type': 'multipart/form-data' } : headers || undefined
    };

    return this.request<T>(config, params);
  };

  public post = async <T>(params: IApiRequestParams) => {
    const { url, payload, isMultipart } = params;
    const config: AxiosRequestConfig = {
      method: 'post',
      url,
      data: payload || undefined,
      headers: isMultipart ? { 'Content-Type': 'multipart/form-data' } : undefined
    };

    return this.request<T>(config, params);
  };

  public delete = async <T>(params: IApiRequestParams) => {
    const { url, payload } = params;
    const config: AxiosRequestConfig = {
      method: 'delete',
      url,
      params: payload || undefined
    };

    return this.request<T>(config, params);
  };
}

export default new Api();
