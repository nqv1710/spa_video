import axios from 'axios';
import loadash from 'lodash';

window._ = loadash;
window.axios = axios;


window.axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';
window.axios.defaults.withCredentials = true;
