import { initGameUI } from "./ui/dom.js";
function bootstrap() {
    const root = document.getElementById("app");
    if (!root) {
        // If the root container is missing, we silently do nothing.
        return;
    }
    initGameUI(root);
}
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap);
}
else {
    bootstrap();
}
