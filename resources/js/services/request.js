import '../bootstrap';
import NProgress from 'nprogress';
import 'nprogress/nprogress.css';
NProgress.configure({ showSpinner: false });

// Create axios instance
const axiosInstance = window.axios.create({
  baseURL: '/api',
  timeout: 10000, // Request timeout
});

// Request intercepter
axiosInstance.interceptors.request.use(
  (config) => {
    NProgress.start();
    return config;
  },
  (error) => {
    console.log(error); // for debug
    NProgress.done();
    Promise.reject(error);
  },
);

// response pre-processing
axiosInstance.interceptors.response.use(
  (response) => {
    NProgress.done();
    return Promise.resolve(response);
  },
  (error) => {
    if (error.response.status == 401 || error.response.status == 419) {
      location.reload();
    }
    NProgress.done();
    return Promise.reject(error);
  },
);

export default axiosInstance;
