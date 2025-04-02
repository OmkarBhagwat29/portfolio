import { Html, useProgress } from '@react-three/drei'
import React from 'react'

const LoaderStatus = () => {
  const { progress } = useProgress()
  return (
    <Html center>
      <div style={{ width: '100px', height: '10px', background: '#222' }}>
        <div style={{ width: `${progress}%`, height: '100%', background: '#fff' }} />
      </div>
    </Html>
  )
}

export default LoaderStatus
