import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import DragonModel from '../../../../component/DragonModel';
// import DragonModel from "../../../component/DragonModel"

const Bottom3D = () => {
    return(
    
             
        <Canvas
       
        camera={{ position: [2, 0, 12.25], fov: 15 ,  zoom: 1.25, near: 1.5}}
        style={{
           backgroundColor: '#2d1e6b!important',
           maxWidth: '1290px',
           height: '100vh',
          
        }}
       
   
       
     >
         <OrbitControls />
        <ambientLight intensity={1.25} />
        <ambientLight intensity={0.1} />
        <directionalLight intensity={0.4} />
        <Suspense fallback={null}>
         <DragonModel position={[0, 0, 0]} />
        </Suspense>
        <OrbitControls />
     </Canvas>
   
      
    )
}
export default Bottom3D