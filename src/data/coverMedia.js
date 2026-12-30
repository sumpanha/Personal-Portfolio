// Optional cover video integration.
// No MP4 was supplied with the redesign brief, so the live voxel SVG scene is
// used by default. To use supplied daytime/nighttime MP4s instead, place them
// in `public/cover/` and flip `enabled` to true:
//   public/cover/cover-day.mp4    public/cover/cover-day-poster.webp
//   public/cover/cover-night.mp4  public/cover/cover-night-poster.webp
export const COVER_MEDIA = {
  enabled: false,
  day: {
    video: '/cover/cover-day.mp4',
    poster: '/cover/cover-day-poster.webp',
  },
  night: {
    video: '/cover/cover-night.mp4',
    poster: '/cover/cover-night-poster.webp',
  },
}
