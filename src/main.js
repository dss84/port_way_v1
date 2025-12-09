import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import "@fortawesome/fontawesome-free/css/all.css";

// CSS principal
import "./assets/css/main.css";

const app = createApp(App);

app.use(router);
app.mount("#app");
