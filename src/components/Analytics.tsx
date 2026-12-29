import Script from 'next/script';

type UmamiSettings = {
    scriptUrl: string;
    websiteId: string;
};

function resolveUmamiSettings(
    scriptUrl: string | undefined,
    websiteId: string | undefined
): UmamiSettings {
    if (
        typeof scriptUrl === 'string' &&
        scriptUrl.trim() !== '' &&
        typeof websiteId === 'string' &&
        websiteId.trim() !== ''
    ) {
        return { scriptUrl, websiteId };
    }

    return {
        scriptUrl: 'https://stats.uzzy.cloud/script.js',
        websiteId: 'dcbb6f66-8e9d-4621-a9f1-818dcf8c4119',
    };
}

export function Analytics() {
    const umamiScriptUrl = process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL;
    const umamiWebsiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;

    let validatedUrl: URL;

    try {
        validatedUrl = new URL(
            resolveUmamiSettings(umamiScriptUrl, umamiWebsiteId).scriptUrl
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
            data-website-id={
                resolveUmamiSettings(umamiScriptUrl, umamiWebsiteId).websiteId
            }
            data-domains="maculewicz.pro,www.maculewicz.pro"
            strategy="afterInteractive"
        />
    );
}
