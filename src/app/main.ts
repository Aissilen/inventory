import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';

import './style.css';
import '@shared/styles/reset.css';
import '@shared/styles/spacing.css';
import '@shared/styles/theme.css';

const app = createApp(App);
app.use(createPinia());
app.mount('#app');
