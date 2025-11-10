"use client"
import React, { useRef } from 'react';
import { useGLTF } from '@react-three/drei';

export default function DragonModel({ ...props }) {

   const group = useRef();


   const { nodes, materials } = useGLTF('/static/green_dragon-02.glb');



   return (
      <group ref={group} {...props} dispose={null}>
      
         <primitive  scale={[0.02, 0.02, 0.02]} object={nodes.Dragon_LOD00} />

         <primitive  scale={[0.02, 0.02, 0.02]} object={materials.Dragon} />

    
      </group>
   );
}

useGLTF.preload('/static/green_dragon-02.glb');