'use client'
import { useEffect } from "react";

type Props = {
    videoId: string
    wrapper: string
    background?: boolean
}

function WistiaPlayer({ videoId, wrapper, background }: Props) {
    useEffect(() => {
        const script1 = document.createElement("script");
        script1.src = `https://fast.wistia.com/embed/medias/${videoId}.jsonp`;
        script1.async = true;
        const script2 = document.createElement("script");
        script2.src = "https://fast.wistia.com/assets/external/E-v1.js";
        script2.async = true;
        const div = document.createElement("div");
        div.innerHTML = `<div class="wistia_responsive_padding" style="padding:56.25% 0 0 0;position:relative;"><div class="wistia_responsive_wrapper" style="height:100%;left:0;position:absolute;top:0;width:100%;"><div class="wistia_embed wistia_async_${videoId} seo=true videoFoam=true" style="height:100%;position:relative;width:100%">&nbsp;</div></div></div>`;
        const container = document.getElementById(wrapper);
        container?.appendChild(script1);
        container?.appendChild(script2);
        container?.appendChild(div);

        return () => {
            if (container) {
                container.innerHTML = "";
            }
        };
    }, []);

    return <div id={`${wrapper}`} className={`${background ? 'tw-absolute tw-inset-0 tw-w-full tw-h-full tw-overflow-hidden tw-opacity-50' : ''}`}></div>;
}

export default WistiaPlayer;