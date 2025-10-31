import { IApi } from '@/lib/api/types';

import Api from './api';

class TopicRequest {
  private api: typeof Api;
  constructor(api: typeof Api) {
    this.api = api;
  }

  getTopics = () => this.api.get<Array<IApi['Topic']>>({ url: `/topics` });
}

export default TopicRequest;
