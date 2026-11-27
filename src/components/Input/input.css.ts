import { style } from "@vanilla-extract/css"
import { vars } from "../../styles/theme.css"

const fieldBase = style({
    width: '100%',
    padding: '10px 12px',
    fontSize: 14,
    color: vars.color.text,
    backgroundColor: vars.color.surface,
    border: `1px solid ${vars.color.border}`,
    borderRadius: vars.radius.sm,
    transition: 'border-color 150ms ease, box-shadow 150ms ease',

    '::placeholder': {color: vars.color.textSubtle},
    ':hover': {borderColor: vars.color.borderStrong},
    ':focus': {
        outline: 'none',
        borderColor: vars.color.brand,
        boxShadow: `0 0 0 3px ${vars.color.brandSubtle}`
    },
    ':disabled': {
        backgroundColor: vars.color.background,
        color: vars.color.textSubtle,
        cursor: 'not-allowed',
    }
})

export const input = style([fieldBase, {height: 40}])

export const textarea = style([fieldBase, {minHeight: 96, lineHeight: 1.5, resize: 'vertical'}])