import { createGlobalTheme } from "@vanilla-extract/css"

export const vars = createGlobalTheme(':root', {
    color: {
        brand: '#4f46e5',
        brandHover: '#4338ca',
        brandSubtle: '#e0e7ff',
        focusRing: '#a5b4fc',
        textOnBrand: '#ffffff',

        text: '#111827',
        textMuted: '#6b7280',
        textSubtle: '#9ca3af',

        background: '#f9fafb',
        surface: '#ffffff',
        border: '#e5e7eb',
        borderStrong: '#d1d5db',

        success: '#16a34a',
        danger: '#dc2626',
    },

    radius:{
        sm: '8px',
        md: '12px',
    },

    font: {
        body: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    },
})