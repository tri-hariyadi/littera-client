import { redirect } from 'next/navigation';

import Api from './api';
import { IApi } from './types';

class UserRequest {
  private api: typeof Api;
  constructor(api: typeof Api) {
    this.api = api;
  }

  registerWithEmail = (payload: IApi['LoginRequest']) =>
    this.api.post({
      url: '/auth/register',
      payload
    });

  loginWithEmail = (payload: IApi['LoginRequest']) =>
    this.api.post({
      url: '/auth/login',
      payload
    });

  loginWithGoogle = () => {
    // const redirectUri = encodeURIComponent('http://localhost:3000/auth/google/callback');
    // const clientId = '';
    // const scope = encodeURIComponent('profile email');
    // const url = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=code&scope=${scope}`;

    const googleOAuthURL = new URL('https://accounts.google.com/o/oauth2/v2/auth');
    googleOAuthURL.searchParams.set('client_id', process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!);
    googleOAuthURL.searchParams.set('redirect_uri', process.env.NEXT_PUBLIC_REDIRECT_URL!);
    googleOAuthURL.searchParams.set('response_type', 'code');
    googleOAuthURL.searchParams.set('scope', 'openid email profile');
    googleOAuthURL.searchParams.set('prompt', 'select_account');

    // window.location.href = googleOAuthURL.toString();
    redirect(googleOAuthURL.toString());
  };

  authGoogle = (code: string) => this.api.post({ url: '/auth/google', payload: { code } });

  refreshToken = () => this.api.get({ url: '/auth/refresh-token' });

  logout = () => this.api.post({ url: 'auth/logout', isErrorless: true });

  getToken = async (): Promise<{ token: string }> => {
    const res = await fetch('/api/cookie', {
      method: 'GET',
      credentials: 'include'
    });
    return await res.json();
  };

  getProfile = (username: string) => this.api.get<IApi['UserProfile']>({ url: `/users/${username}` });

  updateProfile = (payload: IApi['UpdateProfileRequest'], file: File | undefined) => {
    const formData = new FormData();
    if (file) formData.append('file', file);
    formData.append('body', JSON.stringify(payload));

    return this.api.patch({
      url: '/users/info',
      data: formData,
      isMultipart: true
    });
  };

  updateAbout = (payload: { about: { html: string } }) =>
    this.api.patch({
      url: '/users/about',
      data: payload
    });

  revalidateProfile = () =>
    fetch('/api/cache/profile', {
      method: 'POST'
    });
}

export default UserRequest;
