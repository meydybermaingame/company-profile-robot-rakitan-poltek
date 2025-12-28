import { WebsiteSettings } from "@/types/admin";

export async function fetchWebsiteSettings(): Promise<WebsiteSettings | null> {
    try {
        const response = await fetch('/api/settings', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            cache: 'no-store' // Ensure we always get fresh data
        });

        if (!response.ok) {
            throw new Error('Failed to fetch settings');
        }

        return await response.json();
    } catch (error) {
        console.error('Error fetching settings:', error);
        return null;
    }
}

export async function updateWebsiteSettings(settings: WebsiteSettings): Promise<boolean> {
    try {
        const response = await fetch('/api/settings', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(settings),
        });

        if (!response.ok) {
            throw new Error('Failed to update settings');
        }

        return true;
    } catch (error) {
        console.error('Error updating settings:', error);
        return false;
    }
}
