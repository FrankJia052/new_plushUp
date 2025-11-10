import { CircularProgress } from "@mui/material"
import { inter, interContent } from "assets/fonts/custom"
import axios from "axios"
import Layout from "components/GamingWebsite/Layout"
import Button from "components/GamingWebsite/common/Button"
import Image from "next/image"
import { CSSProperties, ChangeEvent, ReactElement, SyntheticEvent, useState } from "react"

type DisplayProps = {
  type: 'text' | 'number' | 'email' | 'password'
  label: string
  value: string | number
  name: string
  style?: CSSProperties
  onChange: (e: ChangeEvent<HTMLInputElement>) => void
}

const InfoDisplay = ({ type, label, value, name, style, onChange }: DisplayProps) => {
  return (
    <div >
      {/* <label htmlFor={name} className="tw-block tw-text-white tw-text-opacity-50 tw-text-xs">{label}</label> */}
      <input required style={style} placeholder={label} type={type} id={name} value={value} name={name} className={`tw-p-4 tw-bg-[#232323] tw-border-2 tw-border-white tw-border-opacity-50 tw-rounded tw-w-full tw-text-sm/relaxed`} onChange={onChange} />
    </div>
  )
}

const ContactUs = () => {
  const [form, setForm] = useState({
    email: '',
    subject: '',
    message: ''
  })
  const [isLoading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const formSubmit = (e: SyntheticEvent) => {
    e.preventDefault()
    setLoading(true)
    axios.post(`${process.env.NEXT_PUBLIC_PRO_DOMAIN}/public/message/create`, {
      name: form.subject,
      email: form.email,
      message: form.message
    }).then(res => {
      setMessage(res.data.msg)
      setLoading(false)
    }).catch(err => {
      setMessage(err.response.data.msg)
      setLoading(false)
    })
  }

  return (
    <div className={`tw-bg-black tw-pt-24 md:tw-pt-32 tw-pb-12 ${interContent.className}`}>
      <div className="tw-max-w-gaming tw-m-auto tw-p-4">
        <div className="tw-flex tw-flex-col md:tw-flex-row tw-border tw-border-white tw-border-opacity-50 tw-rounded tw-overflow-hidden">
          <div className="tw-basis-1/3 tw-text-white tw-relative tw-bg-black">
            <Image alt="blog" src='/img/gamingwebsite/blog.png' width={717} height={572} style={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', opacity: 0.5 }} />
            <div className="tw-p-8 tw-z-10 tw-relative">
              <h1 className={`tw-text-white tw-text-xl md:tw-text-3xl ${inter.className}`}>Contact Us</h1>
              <div>Feel free to contact us on your queries and we will get back to you as soon as possible.</div>
            </div>
          </div>
          <div className="tw-basis-2/3 tw-p-8 tw-text-white tw-bg-[#333331]">
            {!isLoading && <>
              <form onSubmit={formSubmit}>
                <h1 className={`tw-text-white ${inter.className}`}>Send us a Message</h1>
                <p>Ask a us anything or just say hi...</p>
                <InfoDisplay label="Email" name="email" type="email" value={form.email} style={{ marginBottom: '1rem' }} onChange={(e: ChangeEvent<HTMLInputElement>) => setForm(prev => { return { ...prev, email: e.target.value } })} />
                <InfoDisplay label="Subject" name="subject" type="text" value={form.subject} style={{ marginBottom: '1rem' }} onChange={(e: ChangeEvent<HTMLInputElement>) => setForm(prev => { return { ...prev, subject: e.target.value } })} />
                <textarea required name="message" rows={4} cols={50} value={form.message} placeholder="Message" className="tw-border-2 tw-border-white tw-border-opacity-50 tw-mb-4 tw-p-4 tw-bg-[#232323] tw-block tw-w-full tw-rounded tw-text-sm/relaxed" onChange={(e: ChangeEvent<HTMLTextAreaElement>) => setForm(prev => { return { ...prev, message: e.target.value } })} />
                {message && <div className={`tw-text-[#DD00B8] tw-text-sm tw-font-bold tw-mb-4`}>{message}</div>}
                <Button>Send</Button>
              </form>
            </>}
            {isLoading && <CircularProgress sx={{ color: '#c675fe' }} />}
          </div>
        </div>
      </div>
    </div>
  )
}

ContactUs.getLayout = function getLayout(page: ReactElement) {
  return (
    <Layout>{page}</Layout>
  )
}

export default ContactUs