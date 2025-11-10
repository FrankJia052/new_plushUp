import Image from "next/image";
import ExtraRewards from "./ExtraRewards";
import { useState } from "react";


const TopRectangle = () => {
  const [arr, setArr] = useState([1, 2, 3]);
  return (
    <div className="top-rect">
      <div className="innerStyle">
        <div className="leftContainer">
          <img src="/img/gamingwebsite/keith/trophy.png" alt="trophy" width={69} height={64} />
          <span className="innerText">Receive
            <span className="innerInnerText"> extra rewards </span>
            for accumulated check in!</span>
        </div>
        <div className="rightCol">
          {
            arr.map((e, i) => {
              return (
                <span key={i} style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                  <ExtraRewards key={i} value="10" day={3}/>
                  {i < 2 && <Image src="/img/gamingwebsite/keith/arrow.png" width={40} height={40} alt="arrow" key={i + 1} style={{ alignSelf: 'center' }} className="arrowImg"/>}
                </span>
              )
            })
          }
        </div>
      </div>
    </div>
  );
}

export default TopRectangle;