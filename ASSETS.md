# NOVA DETAIL — Visual Assets Manifest

## Bundled Local Assets

To guarantee zero broken images, fast offline loading, consistent aspect ratios, and zero external hotlink dependencies, this repository bundles bespoke procedural dark-studio visual placeholders generated offline as optimized `.jpg` files plus a custom vector `favicon.svg`.

| File Path | Dimensions | Aspect Ratio | Usage |
| :--- | :--- | :--- | :--- |
| `favicon.svg` | Vector (64x64 viewBox) | 1:1 | Browser tab icon |
| `assets/images/hero.jpg` | 1920 × 1080 | 16:9 | Homepage Hero background |
| `assets/images/workshop.jpg` | 1200 × 900 | 4:3 | Homepage About / Studio bay |
| `assets/images/service-01.jpg` | 900 × 675 | 4:3 | Services Preview — Detailing Wash |
| `assets/images/service-02.jpg` | 900 × 675 | 4:3 | Services Preview — Interior Detailing |
| `assets/images/service-03.jpg` | 900 × 675 | 4:3 | Services Preview — Paint Correction |
| `assets/images/service-04.jpg` | 900 × 675 | 4:3 | Services Preview — Ceramic Coating |
| `assets/images/gallery/project-01.jpg` | 1000 × 750 | 4:3 | Portfolio — Paint Correction (Porsche 911) |
| `assets/images/gallery/project-02.jpg` | 1000 × 750 | 4:3 | Portfolio — Paint Protection (Audi RS6) |
| `assets/images/gallery/project-03.jpg` | 1000 × 750 | 4:3 | Portfolio — Interior Detailing (BMW M3) |
| `assets/images/gallery/project-04.jpg` | 1000 × 750 | 4:3 | Portfolio — Paint Correction (Mercedes-AMG GT) |
| `assets/images/gallery/project-05.jpg` | 1000 × 750 | 4:3 | Portfolio — Paint Protection (Porsche Taycan) |
| `assets/images/gallery/project-06.jpg` | 1000 × 750 | 4:3 | Portfolio — Interior Detailing (Range Rover) |
| `assets/images/gallery/project-07.jpg` | 1000 × 750 | 4:3 | Portfolio — Paint Correction (Audi R8 V10) |
| `assets/images/gallery/project-08.jpg` | 1000 × 750 | 4:3 | Portfolio — Paint Protection (BMW X5 M) |

All UI icons (arrows, stars, checkmarks, studio pillars, FAQ plus/close icons) are lightweight inline SVGs created directly for this project with no third-party icon libraries.

---

## Swapping in Real Photography (Optional)

If you want to replace the local procedural renders with real automotive detailing photography from **Unsplash** or **Pexels**:

1. Download high-resolution landscape photos matching the aspect ratios above (`16:9` for `hero.jpg`, `4:3` for all cards and gallery images).
2. Overwrite the corresponding filenames in `assets/images/` and `assets/images/gallery/` — no HTML or CSS changes are required.
3. Update this table with each photographer's name, license (Unsplash License / Pexels License), and direct photo URL for proper attribution.

### Suggested Royalty-Free Search Queries
- `hero.jpg`: *"dark luxury sports car studio lighting"*
- `workshop.jpg`: *"car detailing studio garage lighting"*
- `service-01.jpg`: *"car wash snow foam detailing"*
- `service-02.jpg`: *"luxury car leather interior macro"*
- `service-03.jpg`: *"car paint polishing rotary buffer detailing"*
- `service-04.jpg`: *"water droplets dark car paint ceramic coating"*
- `gallery/project-01.jpg` – `project-08.jpg`: *"black sports car detailing"*, *"luxury car interior leather"*, *"ceramic coating glossy paint"*
