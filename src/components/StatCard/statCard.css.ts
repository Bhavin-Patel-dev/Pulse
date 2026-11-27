import { style } from "@vanilla-extract/css"
import { vars } from "../../styles/theme.css"

export const card = style({
    backgroundColor: vars.color.surface,
    border: `1px solid ${vars.color.border}`,
    borderRadius: vars.radius.md,
    padding: 20,
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
    minWidth: 180,
    transition: 'border-color 150ms ease, transform 150ms ease',

    ':hover': {
        borderColor: vars.color.focusRing,
        transform: 'translateY(-2px)'
    }
})

export const label = style({
    fontSize: 14,
    fontWeight: 500,
    color: vars.color.textMuted,
    transition: 'color 150ms ease',

    selectors: {
        [`${card}:hover &`]: {
            color: vars.color.brand
        }
    }
})

export const value = style({
    fontSize: 32,
    fontWeight: 700,
    lineHeight: 1.2,
    color: vars.color.text,
    transition: 'color 150ms ease',

   selectors: {[`${card}:hover &`]:{
    color: vars.color.brand
   }}
})

const trendBase = style({
    fontSize: 12,
    fontWeight: 500,
})

export const trendUp = style([trendBase,{color: vars.color.success}])
export const trendDown = style([trendBase, {color: vars.color.danger}])