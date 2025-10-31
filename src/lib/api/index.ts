import Api from '@/lib/api/api';

import PostRequest from './post-request';
import TopicRequest from './topic-request';
import UserRequest from './user-request';

class ApiBuilder {
  private static userInstance: UserRequest;
  private static postInstance: PostRequest;
  private static topicInstance: TopicRequest;

  userRequest() {
    if (!ApiBuilder.userInstance) {
      ApiBuilder.userInstance = new UserRequest(Api);
    }
    return ApiBuilder.userInstance;
  }

  postRequest() {
    if (!ApiBuilder.postInstance) {
      ApiBuilder.postInstance = new PostRequest(Api);
    }
    return ApiBuilder.postInstance;
  }

  topicRequest() {
    if (!ApiBuilder.topicInstance) {
      ApiBuilder.topicInstance = new TopicRequest(Api);
    }
    return ApiBuilder.topicInstance;
  }
}

export default new ApiBuilder();
