"use client"
import React, { useRef } from 'react';
import { useGLTF } from '@react-three/drei';

export default function Model({ ...props }) {

   const group = useRef();
   // const { nodes, materials } = useGLTF('https://d1a370nemizbjq.cloudfront.net/f8e25565-9091-474b-aed9-67625f51855a.glb');

   const { nodes, materials } = useGLTF('/static/Claw.glb');

console.log(`nodes`, nodes)
console.log(`materials`, materials)

   return (
      <group ref={group} {...props} dispose={null}>
      
         <primitive object={nodes.pCube14} />
         <primitive object={nodes.pCube15} />
         <primitive object={nodes.pCube16} />
         <primitive object={nodes.pCylinder15} />
         <primitive object={nodes.pCylinder35} />
         <primitive object={nodes.pCylinder36} />
         <primitive object={nodes.pCylinder37} />
         <primitive object={nodes.pCylinder38} />
         <primitive object={nodes.pCylinder39} />
         
         <primitive object={nodes.polySurface44} />
         <primitive object={nodes.polySurface45} />
         <primitive object={nodes.polySurface46} />
         <primitive object={nodes.polySurface47} />
         <primitive object={nodes.polySurface48} />
         <primitive object={nodes.polySurface49} />
         <primitive object={nodes.polySurface50} />
         <primitive object={nodes.polySurface51} />
         <primitive object={nodes.polySurface52} />

         {/* <skinnedMesh
            geometry={nodes.pCube14.geometry}
            // material={materials.plastic_black}
            // skeleton={nodes.pCube14.geometry}
          
         />
    
         <skinnedMesh
            geometry={nodes.polySurface45.geometry}
            // material={materials.plastic_black}
            // skeleton={nodes.pCube14.geometry}
          
         /> */}
    

{/* <skinnedMesh
            geometry={nodes.Wolf3D_Glasses.geometry}
            material={materials.Wolf3D_Glasses}
            skeleton={nodes.Wolf3D_Glasses.skeleton}
         /> */}

    
      </group>
   );
}

useGLTF.preload('/static/Claw.glb');