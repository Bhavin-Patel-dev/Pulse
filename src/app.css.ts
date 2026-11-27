import { style } from "@vanilla-extract/css";
import { media } from "./styles/media";

export const page = style({
    maxWidth: 1200,
    margin: '0 auto',
    padding: 16,
    display: 'grid',
    gap:24,

    '@media': {
        [media.tablet]: {padding: 24},
    }
})

export const statsGrid = style({
    display: 'grid',
    gap: 16,
    gridTemplateColumns: '1fr',

    '@media': {
        [media.tablet]: {gridTemplateColumns: 'repeat(2, 1fr)'},
        [media.desktop]: {gridTemplateColumns: 'repeat(4, 1fr)'},
    }
})

export const form = style({
    display: 'grid',
    gap: 12,
    maxWidth: 420,
})

export const formActions = style({
    display: 'flex',
    gap: 8,
    flexDirection: 'column',

    '@media': {
        [media.tablet]: {flexDirection: 'row'}
    }
})