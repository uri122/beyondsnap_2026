export const GALLERY_PHOTO_MAX_DIMENSION = 1800;
export const GALLERY_PHOTO_QUALITY = 0.85;
export const GALLERY_PHOTO_MAX_FILE_SIZE_MB = 5;
export const GALLERY_PHOTO_UPLOAD_CONCURRENCY = 4;

export const GALLERY_PHOTO_UPLOAD_HINT =
  `권장 규격: 장변 ${GALLERY_PHOTO_MAX_DIMENSION}px 추천 · JPG 또는 PNG · 장당 ${GALLERY_PHOTO_MAX_FILE_SIZE_MB}MB 이하. ` +
  `트래픽/용량 절약을 위해 가로 ${GALLERY_PHOTO_MAX_DIMENSION}px이 넘는 사진은 업로드 시 자동으로 축소.`;

export const GALLERY_THUMBNAIL_ASPECT = 2 / 3;
export const GALLERY_THUMBNAIL_WIDTH = 960;
export const GALLERY_THUMBNAIL_QUALITY = 0.82;

// presigned 업로드 URL 발급 시 허용하는 contentType (서버에서 검사)
export const ALLOWED_UPLOAD_CONTENT_TYPES: readonly string[] = [
  "image/webp",
  "image/jpeg",
  "image/png",
  "image/gif",
];
