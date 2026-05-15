// PanoramaMetadata mô tả thông tin của một ảnh panorama
// Sau khi đọc ảnh bằng sharp, bạn sẽ có object này
export interface PanoramaMetadata {
    width: number       // chiều rộng tính bằng pixel
    height: number      // chiều cao tính bằng pixel
    aspectRatio: number // = width / height, panorama chuẩn là ~2.0
    isValidPanorama: boolean
    format: string      // 'jpeg', 'png', v.v.
    sizeKB: number
  }
  
  // Kết quả sau khi kiểm tra ảnh có đúng chuẩn panorama không
  export interface ValidationResult {
    valid: boolean
    reason?: string  // dấu ? nghĩa là optional — chỉ có khi valid = false
  }