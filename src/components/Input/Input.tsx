import type { ComponentPropsWithoutRef } from 'react'
import * as style from './input.css'

export const Input = (props: ComponentPropsWithoutRef<'input'>) => (
    <input {...props} className={style.input} />
)


export const Textarea = (props: ComponentPropsWithoutRef<'textarea'>) => (
    <textarea {...props} className={style.textarea} />
)
