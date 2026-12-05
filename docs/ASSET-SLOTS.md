# Media slots (client handout)

Every image or video position on the website has a name. Upload the file to Cloudinary with the
public ID "vinds/" followed by the slot name, and it appears automatically. If a file already exists
under a different name, Senovra can map it instead (src/content/media-map.ts).

Example: the file for slot home/hero-poster must have the public ID vinds/home/hero-poster.

| Slot | Type | Ratio | Minimum size |
|---|---|---|---|
| home/hero-drone | Video | 16:9 | 1080p, 8-15 second loop |
| home/hero-poster | Image | 16:9 | 2400px wide |
| home/intro-a, intro-b, intro-c | Image | 4:5, 1:1, 3:2 | 1400px wide |
| home/index-manufacture, index-wholesale, index-export | Image | 3:2 | 1600px wide |
| home/process-01 to process-07 | Image (tea-making stages) | 1:1 | 1200px wide |
| about/philosophy | Image | 3:2 | 1800px wide |
| about/leadership-01 to 03 | Portrait | 4:5 | 1200px wide |
| operations/hero | Image | 16:9 | 2400px wide |
| operations/chapter-01 to 03 | Image | 4:5 / 1:1 | 1600px wide |
| operations/factory-01 to 06 | Image (gallery) | any | 2000px wide |
| history/milestone-01 and up | Image | 16:9 | 2000px wide |
| quality/cert-01 and up | Certificate scan | any | 1600px wide |
| quality/award-01 and up | Award photo | 4:3 | 1600px wide |
| og/default | Share image | 1200x630 | exactly 1200x630 |

## What we need from the client
- Drone footage of estates and factories, and factory exteriors and interiors.
- Photos of each processing stage, quality control, packing and loading.
- People at work (with permission).
- Old photographs and documents for the history page.
- Scans or photos of every certificate and award.
- The logo as SVG or a transparent high-resolution PNG.
- Rights: confirm the company may use every image and video publicly.