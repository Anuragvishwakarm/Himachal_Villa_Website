"use client";

import { useState } from "react";

import { Canvas } from "@react-three/fiber";

import { PointerLockControls } from "@react-three/drei";

import VillaModel from "../../components/VillaModel";

import MiniMap from "../../components/MiniMap";

import WalkControls from "../../components/WalkControls";

export default function TourClient(){

 const [playerPos,setPlayerPos]=useState({
   x:0,
   z:10
 });

 return(

   <div style={{
      width:"100vw",
      height:"100vh"
   }}>

      <MiniMap playerPos={playerPos} />

      <Canvas camera={{position:[0,2,15]}}>

         <ambientLight/>

         <pointLight position={[10,10,10]}/>

         <PointerLockControls/>

         <WalkControls
            setPlayerPos={setPlayerPos}
         />

         <VillaModel/>

      </Canvas>

   </div>

 );

}