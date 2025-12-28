// Type definitions for admin panel data structures

export interface BackgroundItem {
    id: number;
    type: 'text' | 'image' | 'jsx';
    content: string;
}

export interface Talent {
    id: number;
    name: string;
    role: string;
    image: string;
    desc: string;
    instagram?: string;
    twitter?: string;
    linkedin?: string;
}

export interface Technology {
    id: number;
    name: string;
    logo: string;
}

export interface WebsiteSettings {
    name: string;
    description: string;
    email: string;
    whatsapp1: string;
    whatsapp2: string;
    maintenanceMode: boolean;
}

export interface Message {
    id: number;
    name: string;
    email: string;
    phone: string;
    project: string;
    message: string;
    date: string;
}
