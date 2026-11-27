import { style } from "@vanilla-extract/css";
import { media } from "../../styles/media";
import { vars } from "../../styles/theme.css";

export const header = style({
    display: 'flex',
    flexDirection: 'column',
    gap: 16,

    '@media': {
        [media.tablet]: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
        }
    }
})

export const title = style({
    margin: 0,
    fontSize: 24,
    fontWeight: 700,
    color: vars.color.text
})

export const subtitle = style({
    margin: 0,
    fontSize: 14,
    color: vars.color.textMuted
})