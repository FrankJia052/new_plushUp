import Image from "next/image";

const Testing = () => {
  return (
    <div className="tw-bg-[#2D1E6B] tw-h-[100%]">
      <div className="tw-aspect-[1340/1774] md:tw-aspect-[1443/535] tw-p-4 tw-flex tw-justify-center tw-items-center tw-text-center tw-text-white tw-mb-0 tw-flex-col tw-gap-3">
        <div className="tw-flex tw-justify-center tw-items-center tw-text-center tw-gap-[20px]">
          <ImgCard />
          <ImgCard />
          <ImgCard />
        </div>
      </div>
    </div>
  )
}

const ImgCard = () => {
  return (
    <div className="tw-flex tw-justify-center tw-items-center tw-text-center tw-border-[2px] tw-rounded hover:tw-scale-[1.05] hover:tw-border-[5px] active:tw-scale-[0.9] hover:tw-transition-all tw-transition-all tw-p-5 tw-bg-black tw-border-[#797979]">
      <div className="tw-flex tw-justify-center tw-items-center tw-flex-col tw-gap-4">
        <img src="https://images.unsplash.com/photo-1481349518771-20055b2a7b24?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cmFuZG9tfGVufDB8fDB8fHww&w=1000&q=80" alt="globe" width={500} height={500} />
        <div className="tw-flex-1 tw-grow">
          <p>This is a banana</p>
        </div>
      </div>
    </div>
  )
}
export default Testing;