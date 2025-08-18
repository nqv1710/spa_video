import request from '@/services/request';

export function getVideos(params = {}) {
  return request({
    url: '/roles',
    method: 'get',
    params: params,
  });
}
