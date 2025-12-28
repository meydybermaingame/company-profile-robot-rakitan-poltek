// Utility functions for managing images and settings in localStorage

import type { BackgroundItem, Talent, Technology, WebsiteSettings } from '@/types/admin';

// LocalStorage keys
const KEYS = {
    BACKGROUND_ITEMS: 'backgroundItems',
    TALENTS: 'talents',
    TECHNOLOGIES: 'technologies',
    WEBSITE_SETTINGS: 'websiteSettings',
};

// Default data
const DEFAULT_BACKGROUND_ITEMS: BackgroundItem[] = [
    { id: 1, type: 'text', content: 'Item 1' },
    { id: 2, type: 'jsx', content: 'Custom JSX Content' },
    { id: 3, type: 'image', content: 'https://assets.aceternity.com/templates/schedule-1-min.webp' },
    { id: 4, type: 'text', content: 'Item 2' },
    { id: 5, type: 'jsx', content: 'Custom JSX Content' },
    { id: 6, type: 'image', content: 'https://assets.aceternity.com/templates/proactiv-screenshot-1.png' },
    { id: 7, type: 'text', content: 'Item 3' },
    { id: 8, type: 'jsx', content: 'Custom JSX Content' },
    { id: 9, type: 'image', content: 'https://themewagon.com/wp-content/uploads/2025/10/tailadmin-vuejs.webp' },
    { id: 10, type: 'text', content: 'Item 4' },
];

const DEFAULT_TALENTS: Talent[] = [
    {
        id: 1,
        name: "Jerome Polin Sijabat",
        role: "Founder & CEO",
        image: "https://i.pravatar.cc/400?img=11",
        desc: "Jerome is widely known as the creator behind Nihongo Mantappu YouTube channel, co-founder of Mantappu Corp, and Founder of Mantappu Academy who has established himself as a household name in the ed-tech industry."
    },
    {
        id: 2,
        name: "Na Daehoon",
        role: "Chief Creative Officer",
        image: "https://i.pravatar.cc/400?img=12",
        desc: "Daehoon is a Korean who has lived in Indonesia since 2003. He is a husband, and father of 3. In his content, he shares about Korean culture including language, food, fashion, and more."
    },
    {
        id: 3,
        name: "Maria Cellina",
        role: "Lead Robotics Engineer",
        image: "https://i.pravatar.cc/400?img=5",
        desc: "Maria is an expert in robotics control systems with over 5 years of experience in industrial automation. She leads the team in designing efficient and precise robotic solutions."
    },
];

const DEFAULT_TECHNOLOGIES: Technology[] = [
    { id: 1, name: "Arduino", logo: "https://upload.wikimedia.org/wikipedia/commons/8/87/Arduino_Logo.svg" },
    { id: 2, name: "Ruijie", logo: "/logos/ruijie.png" },
    { id: 3, name: "PHP", logo: "https://upload.wikimedia.org/wikipedia/commons/2/27/PHP-logo.svg" },
    { id: 4, name: "React", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg" },
    { id: 5, name: "Next.js", logo: "https://assets.vercel.com/image/upload/v1662130559/nextjs/Icon_light_background.png" },
    { id: 6, name: "Tailwind CSS", logo: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg" },
];

const DEFAULT_WEBSITE_SETTINGS: WebsiteSettings = {
    name: "Robot Rakitan",
    description: "Jasa Pembuatan Robot, IoT, dan Aplikasi - Cepat, Murah, dan Hasil Maksimal.",
    email: "info@robotrakitan.com",
    whatsapp1: "628889665831",
    whatsapp2: "62895393971871",
    maintenanceMode: false,
};

// ============ Background Items Management ============

export function getBackgroundItems(): BackgroundItem[] {
    if (typeof window === 'undefined') return DEFAULT_BACKGROUND_ITEMS;

    try {
        const stored = localStorage.getItem(KEYS.BACKGROUND_ITEMS);
        if (stored) {
            return JSON.parse(stored);
        }
    } catch (error) {
        console.error('Error reading background items:', error);
    }
    return DEFAULT_BACKGROUND_ITEMS;
}

export function saveBackgroundItems(items: BackgroundItem[]): void {
    if (typeof window === 'undefined') return;

    try {
        localStorage.setItem(KEYS.BACKGROUND_ITEMS, JSON.stringify(items));
    } catch (error) {
        console.error('Error saving background items:', error);
    }
}

export function addBackgroundItem(item: Omit<BackgroundItem, 'id'>): void {
    const items = getBackgroundItems();
    const newItem = {
        ...item,
        id: Date.now(),
    };
    items.push(newItem);
    saveBackgroundItems(items);
}

export function deleteBackgroundItem(id: number): void {
    const items = getBackgroundItems();
    const filtered = items.filter(item => item.id !== id);
    saveBackgroundItems(filtered);
}

export function updateBackgroundItem(id: number, updatedItem: BackgroundItem): void {
    const items = getBackgroundItems();
    const index = items.findIndex(item => item.id === id);
    if (index !== -1) {
        items[index] = updatedItem;
        saveBackgroundItems(items);
    }
}

export function reorderBackgroundItem(fromIndex: number, toIndex: number): void {
    const items = getBackgroundItems();
    const [removed] = items.splice(fromIndex, 1);
    items.splice(toIndex, 0, removed);
    saveBackgroundItems(items);
}

// ============ Talents Management ============

export function getTalents(): Talent[] {
    if (typeof window === 'undefined') return DEFAULT_TALENTS;

    try {
        const stored = localStorage.getItem(KEYS.TALENTS);
        if (stored) {
            return JSON.parse(stored);
        }
    } catch (error) {
        console.error('Error reading talents:', error);
    }
    return DEFAULT_TALENTS;
}

export function saveTalents(talents: Talent[]): void {
    if (typeof window === 'undefined') return;

    try {
        localStorage.setItem(KEYS.TALENTS, JSON.stringify(talents));
    } catch (error) {
        console.error('Error saving talents:', error);
    }
}

export function addTalent(talent: Omit<Talent, 'id'>): void {
    const talents = getTalents();
    const newTalent = {
        ...talent,
        id: Date.now(),
    };
    talents.push(newTalent);
    saveTalents(talents);
}

export function updateTalent(id: number, talent: Talent): void {
    const talents = getTalents();
    const index = talents.findIndex(t => t.id === id);
    if (index !== -1) {
        talents[index] = talent;
        saveTalents(talents);
    }
}

export function deleteTalent(id: number): void {
    const talents = getTalents();
    const filtered = talents.filter(t => t.id !== id);
    saveTalents(filtered);
}

// ============ Technologies Management ============

export function getTechnologies(): Technology[] {
    if (typeof window === 'undefined') return DEFAULT_TECHNOLOGIES;

    try {
        const stored = localStorage.getItem(KEYS.TECHNOLOGIES);
        if (stored) {
            return JSON.parse(stored);
        }
    } catch (error) {
        console.error('Error reading technologies:', error);
    }
    return DEFAULT_TECHNOLOGIES;
}

export function saveTechnologies(technologies: Technology[]): void {
    if (typeof window === 'undefined') return;

    try {
        localStorage.setItem(KEYS.TECHNOLOGIES, JSON.stringify(technologies));
    } catch (error) {
        console.error('Error saving technologies:', error);
    }
}

export function addTechnology(tech: Omit<Technology, 'id'>): void {
    const technologies = getTechnologies();
    const newTech = {
        ...tech,
        id: Date.now(),
    };
    technologies.push(newTech);
    saveTechnologies(technologies);
}

export function deleteTechnology(id: number): void {
    const technologies = getTechnologies();
    const filtered = technologies.filter(t => t.id !== id);
    saveTechnologies(filtered);
}

// ============ Website Settings Management ============

export function getWebsiteSettings(): WebsiteSettings {
    if (typeof window === 'undefined') return DEFAULT_WEBSITE_SETTINGS;

    try {
        const stored = localStorage.getItem(KEYS.WEBSITE_SETTINGS);
        if (stored) {
            return JSON.parse(stored);
        }
    } catch (error) {
        console.error('Error reading website settings:', error);
    }
    return DEFAULT_WEBSITE_SETTINGS;
}

export function saveWebsiteSettings(settings: WebsiteSettings): void {
    if (typeof window === 'undefined') return;

    try {
        localStorage.setItem(KEYS.WEBSITE_SETTINGS, JSON.stringify(settings));
        // Trigger a custom event to notify components about the change
        window.dispatchEvent(new Event('websiteSettingsChanged'));
    } catch (error) {
        console.error('Error saving website settings:', error);
    }
}

export function resetWebsiteSettings(): void {
    saveWebsiteSettings(DEFAULT_WEBSITE_SETTINGS);
}

// ============ Stats Helper ============

export function getTotalImagesCount(): number {
    const backgroundImages = getBackgroundItems().filter(item => item.type === 'image').length;
    const talentsImages = getTalents().length;
    const techLogos = getTechnologies().length;

    return backgroundImages + talentsImages + techLogos;
}
