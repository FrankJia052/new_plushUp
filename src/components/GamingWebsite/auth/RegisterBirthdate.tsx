import { inter } from 'assets/fonts/custom'
import { motion } from 'framer-motion'
import { ChangeEvent, Dispatch, SetStateAction, useEffect, useRef, useState } from 'react'
import { RegisterData } from 'types/gamingwebsite'
import AuthButton from './AuthButton'
import moment from 'moment'

type Props = {
    birthdate: {
        [k: string]: string
        d: string
        m: string
        y: string
    }
    setBirthdate: Dispatch<SetStateAction<RegisterData>>
    next: () => void
}

const RegisterBirthdate = ({ birthdate, setBirthdate, next }: Props) => {
    const fields = [
        {
            id: 'date',
            placeholder: 'DD',
            value: birthdate.d
        },
        {
            id: 'month',
            placeholder: 'MM',
            value: birthdate.m
        },
        {
            id: 'year',
            placeholder: 'YYYY',
            value: birthdate.y
        }
    ]

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const target = fields[focus].id[0]

        setBirthdate(prev => {
            return {
                ...prev, birthdate: {
                    ...birthdate,
                    [target]: e.target.value.length > 0 ? e.target.value.slice(0, target === 'y' ? 4 : 2) : e.target.value
                }
            }
        })
    }

    const date = moment(`${birthdate.y}-${birthdate.m}-${birthdate.d}`, 'YYYY-MM-DD')
    const validate = date.isValid()
    const isFilled = birthdate.d.length > 0 && birthdate.m.length > 0 && birthdate.y.length > 0

    const [focus, setFocus] = useState(-1)

    const active = (idx: number) => {
        return idx === focus || fields[idx].value.length > 0
    }

    const refs = useRef<(HTMLDivElement | null)[]>([])

    useEffect(() => {
        refs.current[focus]?.focus()
    }, [focus])

    useEffect(()=>{
            if (birthdate.d.length === 2) {
                refs.current[1]?.focus()
            }
    },[birthdate.d])

    useEffect(()=>{
            if (birthdate.m.length === 2) {
                refs.current[2]?.focus()
            }
    },[birthdate.m])

    return (
        <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 1 }}>
            <h1 className={`${inter.className} tw-text-black tw-text-xl tw-m-0 tw-pt-8 tw-pb-4`}>When were you born?</h1>
            <div className={`${inter.className} tw-mb-12 tw-text-sm`}>Lets find out how old you are.</div>
            <div className={`tw-relative ${!isFilled && 'tw-bg-gray-600 tw-outline-gray-600'} ${!validate && isFilled && 'tw-bg-[#DD00B8] tw-outline-[#DD00B8]'} tw-flex tw-gap-[2px]  tw-outline tw-outline-2  tw-rounded tw-overflow-hidden tw-text-left ${inter.className} tw-transition-all`}>
                <div className={`${focus === -1 ? 'tw-opacity-100 tw-z-10' : 'tw-opacity-0'} tw-origin-left tw-transition-all tw-duration-300 tw-absolute tw-inset-0 tw-w-full tw-h-full tw-bg-white`} onClick={() => setFocus(0)}>
                    <div className={`tw-absolute tw-z-10 tw-top-2 tw-left-4 tw-text-black ${!validate && isFilled && 'tw-text-[#DD00B8]'}`}>BIRTHDATE</div>
                    <div className='tw-px-4 tw-pt-6 tw-pb-2'>{birthdate.d ? `${birthdate.d}` : 'DD'} | {birthdate.m ? `${birthdate.m}` : 'MM'} | {birthdate.y ? `${birthdate.y}` : 'YYYY'}</div>
                </div>
                {fields.map((i, idx) => (
                    <div key={idx} className='tw-relative tw-bg-white'>
                        <label htmlFor={i.id} className={`tw-transition-all tw-absolute tw-w-full tw-h-full tw-rounded tw-uppercase ${active(idx) ? 'tw-px-4 tw-pt-2 tw-pb-6' : 'tw-p-4'} ${!validate && isFilled && 'tw-text-[#DD00B8]'}`}>{i.id}</label>
                        <input ref={(ref) => refs.current[idx] = ref} onFocus={() => setFocus(idx)} onBlur={() => setFocus(-1)} id={i.id} type="number" placeholder={i.placeholder} value={i.value} onChange={handleChange} className={`tw-w-full focus:tw-outline-none tw-text-black ${active(idx) ? 'tw-px-4 tw-pt-6 tw-pb-2' : 'tw-p-4 tw-opacity-0'}`} />
                    </div>
                ))}
            </div>
            <AuthButton style={{ display: 'block', margin: '2rem auto' }} disabled={!validate || !isFilled} clickMethod={next}>{'->'}</AuthButton>
        </motion.div>
    )
}

export default RegisterBirthdate