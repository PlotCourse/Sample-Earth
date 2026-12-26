export function writeCookie(name: string, value: string): void {
    document.cookie = `${name}=${value};path=/`;
}

export function readCookies(): { [name: string]: string } {
    const ix: { [name: string]: string } = {};
    const allCookies = document.cookie;

    const cookies = allCookies.split(";");

    for (const c of cookies) {
        const parts = c.split("=");
        const name = parts[0]?.trim()?.toLowerCase();
        const val = parts[1]?.trim();

        if (name && val) {
            ix[name] = val;
        }
    }

    return ix;
}

export function readCookie(name: string): string {
    const ix = readCookies();
    return ix[name.toLowerCase()];
}
