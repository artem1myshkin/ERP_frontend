import axios from "axios";

const configuredApiUrl = import.meta.env.VITE_API_URL?.trim();
const runtimeApiUrl = `${window.location.protocol}//${window.location.hostname}:5080/api`;
const baseURL =
    configuredApiUrl && (import.meta.env.DEV || !configuredApiUrl.startsWith("/"))
        ? configuredApiUrl
        : runtimeApiUrl;

const $host = axios.create({
    baseURL,
});

export {
    $host
};
