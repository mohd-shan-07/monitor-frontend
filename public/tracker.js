(function() {
    // We will change this to your hosted backend URL later
  const TRACKING_API_URL = 'https://monitor-controller.onrender.com/api/track';
    
    // Extract the API key from the script tag's data attribute
    const scriptTag = document.currentScript || document.querySelector('script[data-api-key]');
    const apiKey = scriptTag ? scriptTag.getAttribute('data-api-key') : null;

    if (!apiKey) {
        console.error('MonitorSaaS Error: No API key provided in the script tag.');
        return;
    }

    const collectData = () => {
        const ua = navigator.userAgent;
        let device = 'Desktop';
        if (/Mobi|Android/i.test(ua)) device = 'Mobile';
        if (/Tablet|iPad/i.test(ua)) device = 'Tablet';

        return {
            apiKey: apiKey,
            url: window.location.href,
            path: window.location.pathname,
            referrer: document.referrer,
            browser: navigator.appName, // Basic detection
            os: navigator.platform,
            device: device,
            screen: `${window.screen.width}x${window.screen.height}`,
        };
    };

    const sendData = async () => {
        const data = collectData();
        try {
            await fetch(TRACKING_API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
                keepalive: true // Ensures the request finishes even if the user closes the tab quickly
            });
        } catch (error) {
            console.error('MonitorSaaS Error: Failed to send tracking data.');
        }
    };

    // Fire the tracking event when the window loads
    window.addEventListener('load', sendData);
})();