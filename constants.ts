
import type { Platform } from './types';

interface PlatformInfo {
    name: Platform;
}

export const PLATFORMS: PlatformInfo[] = [
    { name: 'Facebook' },
    { name: 'LinkedIn' },
    { name: 'Medium' },
    { name: 'X' },
];

export const TIMEZONES: { value: string, label: string }[] = [
    { value: 'Etc/UTC', label: 'UTC (Coordinated Universal Time)' },
    { value: 'America/New_York', label: 'EST (Eastern Standard Time)' },
    { value: 'America/Chicago', label: 'CST (Central Standard Time)' },
    { value: 'America/Denver', label: 'MST (Mountain Standard Time)' },
    { value: 'America/Los_Angeles', label: 'PST (Pacific Standard Time)' },
    { value: 'Europe/London', label: 'GMT (Greenwich Mean Time)' },
    { value: 'Europe/Berlin', label: 'CET (Central European Time)' },
    { value: 'Asia/Tokyo', label: 'JST (Japan Standard Time)' },
    { value: 'Australia/Sydney', label: 'AEST (Australian Eastern Standard Time)' },
];