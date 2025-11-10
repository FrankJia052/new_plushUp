import { inter } from "assets/fonts/custom"
import { CSSProperties, ChangeEvent, forwardRef } from "react"

type Props = {
    type: 'text' | 'number' | 'email' | 'password'
    label: string
    value: string | number
    name: string
    disabled?: boolean
    pattern?: string
    onChange?: (e: ChangeEvent<HTMLInputElement>) => void
    style?: CSSProperties
    autocomplete?: string
}

const InputField = forwardRef<HTMLInputElement, Props>(function({ value, label, name, type, onChange, pattern, style, autocomplete }, ref) {
    return (
        <fieldset className={`tw-w-full tw-relative tw-text-left ${inter.className} tw-group`} style={style}>
            <label htmlFor={name} className={`tw-absolute tw-w-full tw-h-full tw-rounded ${value === '' ? ' tw-p-4' : 'tw-px-2 tw-pt-2 tw-pb-6'} group-invalid:tw-text-[#DD00B8] tw-transition-all`}>{label}</label>
            <input
                ref={ref}
                id={name}
                className={`tw-w-full tw-rounded tw-transition-[outline,color,background-color] tw-outline tw-outline-2 active:tw-outline-black focus:tw-bg-[#efefef] invalid:tw-outline-[#FAC4FF] group-invalid:tw-text-[#DD00B8] ${value === '' ? 'tw-p-4' : 'tw-px-2 tw-pt-6 tw-pb-2'}`}
                type={type}
                value={value}
                name={name}
                pattern={pattern}
                onChange={onChange}
                autoComplete={autocomplete ? autocomplete : 'off'}
            />
        </fieldset>
    );
})

InputField.displayName = "InputField"

export default InputField