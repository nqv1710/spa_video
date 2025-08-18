import request from '../services/request';

/**
 * Simple RESTful resource class
 */
class Resource {
  constructor(uri) {
    this.uri = uri;
  }

  list(query) {
    return request({
      url: '/' + this.uri,
      method: 'get',
      params: query,
    });
  }

  get(id, query = {}) {
    return request({
      url: '/' + this.uri + '/' + id,
      method: 'get',
      params: query,
    });
  }

  store(resource) {
    return request({
      url: '/' + this.uri,
      method: 'post',
      data: resource,
    });
  }

  update(id, resource) {
    return request({
      url: '/' + this.uri + '/' + id,
      method: 'put',
      data: resource,
    });
  }

  storeOrUpdate(resource) {
    if (resource.id) {
      return request({
        url: '/' + this.uri + '/' + resource.id,
        method: 'put',
        data: resource,
      });
    } else {
      return request({
        url: '/' + this.uri,
        method: 'post',
        data: resource,
      });
    }
  }

  destroy(id, query = {}) {
    return request({
      url: '/' + this.uri + '/' + id,
      method: 'delete',
      params: query,
    });
  }

  destroys(resource) {
    return request({
      url: '/' + this.uri + '/destroys/many',
      method: 'put',
      data: resource,
    });
  }

  emptyTrash(query = {}) {
    return request({
      url: '/' + this.uri + '/trash/empty',
      method: 'delete',
      params: query,
    });
  }

  restore(id, resource = {}) {
    return request({
      url: '/' + this.uri + '/restore/' + id,
      method: 'put',
      data: resource,
    });
  }
}

export { Resource as default };
