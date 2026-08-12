import { useMemo } from 'react'

interface DeviceCapability {
  supports3D: boolean
  isLowEnd: boolean
  isMobile: boolean
}

export function useDeviceCapability(): DeviceCapability {
  return useMemo(() => {
    if (typeof window === 'undefined') {
      return { supports3D: false, isLowEnd: false, isMobile: false }
    }

    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
    const cores = navigator.hardwareConcurrency ?? 4
    const isLowEnd = cores < 4

    // Deteksi WebGL support
    let supportsWebGL = false
    try {
      const canvas = document.createElement('canvas')
      supportsWebGL = !!(
        canvas.getContext('webgl2') || canvas.getContext('webgl')
      )
    } catch {
      supportsWebGL = false
    }

    return {
      supports3D: supportsWebGL && !isLowEnd,
      isLowEnd,
      isMobile,
    }
  }, [])
}
