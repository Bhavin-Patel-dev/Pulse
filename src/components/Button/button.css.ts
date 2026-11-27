import { style } from "@vanilla-extract/css"
import { vars } from "../../styles/theme.css"

const buttonBase = style({
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 40,
    padding: '0 16px',
    fontSize: 14,
    fontWeight: 500,
    lineHeight: 1,
    borderRadius: vars.radius.sm,
    border: '1px solid transparent',
    cursor: 'pointer',
    transition: 'background-color 150ms ease, border-color 150ms ease',

    ':focus-visible': {
        outline: `2px solid ${vars.color.focusRing}`,
        outlineOffset: 2,
    },

    ':disabled': {
        opacity: 0.5,
        cursor: 'not-allowed',
    }
})

export const primary = style([
    buttonBase, {
        backgroundColor: vars.color.brand,
        color: vars.color.textOnBrand,

        selectors: {
            '&:hover:not(:disabled)': {backgroundColor: vars.color.brandHover}
        }
    }
])

export const secondary = style([
    buttonBase, {
    backgroundColor: vars.color.surface,
    color: vars.color.text,
    borderColor: vars.color.border,

    selectors: {
        '&:hover:not(:disabled)': {backgroundColor: vars.color.background, borderColor: vars.color.borderStrong}
    }
}])