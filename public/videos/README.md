# Video assets

Drop production video files here and reference them from code as `/videos/<name>`.

Expected files (referenced by the site, currently shown as animated placeholders):

| File | Where it's used | Suggested content |
| --- | --- | --- |
| `hero-ocean.mp4` | Home hero background | Slow cinematic aerial of open sea / offshore wind array, colour-graded toward teal. 1920×1080, ~10s loop, muted, H.264. |
| `hero-ocean.webm` | Home hero (webm fallback) | Same as above, VP9. |
| `vlidar-buoy.mp4` | V-LiDAR hero | The V-LiDAR floating buoy at sea, drone orbit. |
| `data-abstract.mp4` | Services intro | Abstract data / current-flow visualisation. |

Until these are added, the `<VideoBackground>` component renders an animated gradient placeholder.
