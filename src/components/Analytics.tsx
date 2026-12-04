import Script from 'next/script';

const defaultUmamiScriptUrl = 'https://stats.uzzy.cloud/script.js';
const defaultUmamiWebsiteId = 'dcbb6f66-8e9d-4621-a9f1-818dcf8c4119';

export function Analytics() {
    const umamiScriptUrl = process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL || defaultUmamiScriptUrl;
    const umamiWebsiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID || defaultUmamiWebsiteId;

    let validatedUrl: URL;

    try {
        validatedUrl = new URL(umamiScriptUrl);
    } catch {
        return null;
    }

    if (validatedUrl.protocol !== 'https:') {
        return null;
    }

    return (
        <Script
            src={validatedUrl.toString()}
            data-website-id={umamiWebsiteId}
            data-domains="maculewicz.pro,www.maculewicz.pro"
            strategy="afterInteractive"
        />
    );
}
