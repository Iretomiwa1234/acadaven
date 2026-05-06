import Echo from 'laravel-echo';
import Pusher from 'pusher-js';

window.Pusher = Pusher;

export const initEcho = (key, cluster) => {
    if (window.Echo) return window.Echo;

    window.Echo = new Echo({
        broadcaster: 'pusher',
        key: key,
        cluster: cluster,
        forceTLS: true
    });

    return window.Echo;
};
