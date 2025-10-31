import { AxiosRequestConfig } from 'axios';

export interface IApiRequestParams {
  url: string;
  payload?: ILooseObject;
  data?: FormData;
  isMultipart?: boolean;
  headers?: AxiosRequestConfig.headers;
  isErrorless?: boolean;
}

export interface IApi<T = Any> {
  Response: {
    status: boolean;
    message: string;
    data?: T;
    errors?: ILooseObject;
  };

  LoginRequest: {
    email: string;
    password: string;
  };

  UserProfile: {
    name: string;
    username: string;
    short_bio: string;
    about: string;
    avatar_url: string;
    banner_url: string;
    pronouns: Array<string>;
    followers: number;
    following: number;
  };

  UpdateProfileRequest: {
    name: string;
    pronouns: Array<string>;
    short_bio: string;
  };

  Topic: {
    id: string;
    name: string;
  };

  Article: {
    id: string;
    user_id: string;
    topic_id: string;
    banner_article: string;
    title: string;
    description: string;
    content: string;
    views: number;
    type: 'article' | 'post';
    is_published: boolean;
    created_at: string;
    updated_at: string;
    username: string;
    name: string;
    short_bio: string;
    avatar_url: string;
  };

  ArticleRequest: {
    topic_id: string;
    title: string;
    description: string;
    content: {
      html: string;
    };
    type: 'article';
    is_published: boolean;
  };

  MediaArticle: {
    upload_id: string;
    file_path: string;
  };

  StatusUploadMediaArticle: {
    received: number;
    size: number;
    done: boolean;
  };

  PutChunkResponse: {
    done: boolean;
    range: string;
  };
}
