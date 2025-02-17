import { useThree } from '@react-three/fiber'
import React from 'react'

const RenderConfiguration = () => {
  const { gl } = useThree()

  gl.setPixelRatio(Math.min(window.devicePixelRatio, 0.75))
  gl.shadowMap.enabled = false

  return <></>
}

export default RenderConfiguration
