import { InertiaLinkProps } from '@inertiajs/react';
import { LucideIcon } from 'lucide-react';

export interface Auth {
    user: User;
}

export interface BreadcrumbItem {
    title: string;
    href: string;
}

export interface Household {
    id: string;
    name: string;
    type: string;
    role: string;
    role_label: string;
    memberCount: number;
    isCurrent?: boolean;
}

export interface HouseholdOnboarding {
    id: string;
    user_id: string;
    current_step: string;
    completed_at: string | null;
    created_at: string;
    updated_at: string;
}

export interface HouseholdTypeOption {
    value: number;
    name: string;
    label: string;
    icon: string;
}

export interface HomeTypeOption {
    value: number;
    name: string;
    label: string;
    icon: string;
}

export interface NavGroup {
    title: string;
    items: NavItem[];
}

export interface NavItem {
    title: string;
    href: NonNullable<InertiaLinkProps['href']>;
    icon?: LucideIcon | null;
    isActive?: boolean;
}

export interface SharedData {
    name: string;
    quote: { message: string; author: string };
    auth: Auth;
    sidebarOpen: boolean;
    household: Household | null;
    households: Household[];
    [key: string]: unknown;
}

export interface User {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    email_verified_at: string | null;
    two_factor_enabled?: boolean;
    created_at: string;
    updated_at: string;
    [key: string]: unknown; // This allows for additional properties...
}
