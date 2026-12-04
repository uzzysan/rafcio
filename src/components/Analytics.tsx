import Script from 'next/script';

function getUmamiSettingOrDefault(value: string | undefined, fallback: string): string {
    if (typeof value !== 'string' || value.trim() === '') {
        return fallback;
    }
    return value;
}

export function Analytics() {
    const umamiScriptUrl = process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL;
    const umamiWebsiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;

    let validatedUrl: URL;

    try {
        validatedUrl = new URL(
            getUmamiSettingOrDefault(umamiScriptUrl, 'https://stats.uzzy.cloud/script.js')
        );
    } catch {
        return null;
    }

    if (validatedUrl.protocol !== 'https:') {
        return null;
    }

    return (
        <Script
            src={validatedUrl.toString()}
            data-website-id={getUmamiSettingOrDefault(
                umamiWebsiteId,
                'dcbb6f66-8e9d-4621-a9f1-818dcf8c4119'
            )}
            data-domains="maculewicz.pro,www.maculewicz.pro"
            strategy="afterInteractive"
        />
    );
}
