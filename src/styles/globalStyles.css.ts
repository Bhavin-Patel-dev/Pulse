import { globalStyle } from "@vanilla-extract/css"
import { vars } from "./theme.css"

globalStyle('*, *::before, *::after', {
    boxSizing: "border-box",
})

globalStyle('html, body', {
    margin: 0,
    padding: 0,
})

globalStyle('body', {
    fontFamily: vars.font.body,
    backgroundColor: vars.color.background,
    color: vars.color.text,
    lineHeight: 1.5,
})

globalStyle('button, input, textarea',{
    font: 'inherit',
})
