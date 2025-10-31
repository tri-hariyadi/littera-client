import { IApi } from '@/lib/api/types';

import Api from './api';

class PostRequest {
  private api: typeof Api;

  constructor(api: typeof Api) {
    this.api = api;
  }

  getPosts = () => this.api.get<IApi['UserProfile']>({ url: `/posts` });
  getArticles = () => this.api.get<IApi['Article']>({ url: `/posts/article` });

  createArticle = (payload: IApi['ArticleRequest'], file: File | undefined) => {
    const formData = new FormData();
    if (file) formData.append('file', file);
    formData.append('body', JSON.stringify(payload));

    return this.api.post({
      url: '/posts',
      data: formData,
      isMultipart: true
    });
  };

  uploadPostMedia = (file: File | undefined) => {
    return this.api.post<IApi['MediaArticle']>({
      url: '/posts/media',
      payload: {
        file_name: file?.name,
        size: file?.size
      }
    });
  };

  getStatusPostMedia = (id: string) => this.api.get<IApi['StatusUploadMediaArticle']>({ url: `/posts/media/${id}` });

  putPostMedia = async (
    file: File | undefined,
    cb?: (progress: number, remainingTime: number, url?: string) => void
  ): Promise<string> => {
    if (!file) return '';

    const CHUNK = 1024 * 512; // 1MB
    const { data } = await this.uploadPostMedia(file);

    let received = 0;
    let uploadedBytes = 0;
    const startTime = Date.now();

    try {
      const st = await this.getStatusPostMedia(data?.upload_id || '');
      received = st.data?.received || 0;
    } catch {}

    while (received < file.size) {
      const start = received;
      const end = Math.min(start + CHUNK, file.size);
      const chunk = file.slice(start, end);
      const contentRange = `bytes ${start}-${end - 1}/${file.size}`;

      const resp = await this.api.put<IApi['PutChunkResponse']>({
        url: `/posts/media/${data?.upload_id || ''}`,
        headers: {
          'Content-Type': 'application/octet-stream',
          'Content-Range': contentRange
        },
        payload: chunk
      });

      if (resp.status) {
        // Get progress from header Range server (optional)
        const range = resp.data?.range; // "bytes=0-<received-1>"
        if (range?.startsWith('bytes=0-')) {
          const last = Number(range.split('-')[1]);
          received = last + 1;
        } else {
          received = end; // fallback
        }
        uploadedBytes += chunk.size;
        const elapsedTime = (Date.now() - startTime) / 1000; // seconds
        const speed = uploadedBytes / elapsedTime; // bytes/sec
        const remainingTime = (file.size - uploadedBytes) / speed;
        cb?.(Math.round((received / file.size) * 100), remainingTime, data?.file_path);
      } else {
        // If failed, check status then retry next position
        const st = await this.getStatusPostMedia(data?.upload_id || '');
        received = st.data?.received || 0;
      }
    }

    return data?.file_path || '';
  };
}

export default PostRequest;
