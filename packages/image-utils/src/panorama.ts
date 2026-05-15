import type { PanoramaMetadata, ValidationResult } from './types'

// Ảnh equirectangular chuẩn có tỉ lệ width:height = 2:1
// Ví dụ: 4096x2048, 8192x4096, 2048x1024
const EXPECTED_RATIO = 2.0
const RATIO_TOLERANCE = 0.15  // cho phép lệch 15% — vì thực tế không phải lúc nào cũng chính xác 2:1

export function validatePanorama(meta: PanoramaMetadata): ValidationResult {
  const ratioDiff = Math.abs(meta.aspectRatio - EXPECTED_RATIO)

  if (ratioDiff > RATIO_TOLERANCE) {
    return {
      valid: false,
      reason: `Tỉ lệ ${meta.aspectRatio.toFixed(2)}:1 không phải panorama 360° (cần gần 2:1)`
    }
  }

  if (meta.width < 1024) {
    return {
      valid: false,
      reason: `Ảnh quá nhỏ (${meta.width}px). Panorama cần tối thiểu 1024px chiều rộng`
    }
  }

  return { valid: true }
}