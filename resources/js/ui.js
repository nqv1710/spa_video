import { createApp } from 'vue';
import SampleComponent from './Components/SampleComponent.vue';

const app = createApp({});

app.component('SampleComponent', SampleComponent);

app.mount('#app');
