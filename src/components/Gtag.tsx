//gtag.js

import React from "react"

export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GOOGLE_ID



export const pageview = (url: any) => {
  window.gtag("config", GA_TRACKING_ID, {
    page_path: url,
  })
}


// const EditExtraReward: React.FC<{currentExtraReward: any, isEdit: boolean }> = ({
//     currentExtraReward,
//      isEdit }) => {

export const event =  ( action: any, category: any, label: any, value: any ) => {
  window.gtag("event", action, {
    event_category: category,
    event_label: label,
    value: value,
  })
}