# Lotus Fashion AI assets

The current device artwork is an illustrative concept, not a product photograph or a genuine try-on result. Replace it with approved, owned assets after review. Categories are presented as compatibility enquiries until confirmed. The comparison and video sections are intentionally hidden until real, approved assets are available.

The product-page hero uses the supplied `public/Lotus Fashion AI virtual try-on showcase.png`, the e-commerce card uses `public/Emerald saree virtual try-on.png`, the tablet card uses `public/AI sari try-on tablet demo.png`, the non-touch card uses `public/Lotus Fashion AI saree try-on kiosk.png`, and the touchscreen card, homepage carousel, homepage feature and AI Solutions feature use `public/Lotus Fashion AI touchscreen try-on.png`. These and the category images are served as pre-sized JPEG copies from `public/images/lotus-fashion-ai/optimized/` without runtime image optimization, which times out on the production host. Regenerate the copies when replacing their source images.

All fashion categories use supplied images configured in `src/app/data/lotusFashionAI.ts`.

Place assets under `public/images/lotus-fashion-ai/` and update `src/app/data/lotusFashionAI.ts` and the relevant components when enabling them.

| Filename | Recommended size | Content |
| --- | --- | --- |
| `hero-banner.webp` | 2400 x 1350, 16:9 | Indian textile showroom, customer and standee; leave space for text |
| `product-showcase.webp` | 1600 x 1200, 4:3 | Standee, tablet and laptop showing approved demonstrations |
| `ecommerce-tryon.webp`, `tablet-tryon.webp`, `non-touch-standee.webp`, `touchscreen-standee.webp` | 1200 x 900 each, 4:3 | Approved photographs or screenshots of each solution |
| `how-it-works.webp`, `partnership.webp` | 1200 x 900, 4:3 | Approved workflow and partnership imagery |
| `categories/*.webp` | 800 x 1000, 4:5 | Licensed or owned garment category images |
| `examples/{saree,womens-ethnic,mens-shirt,western}-{original,garment,result}.webp` | Consistent dimensions per set, original and result aligned | Consented original photo, garment photo and genuine AI result. A category appears only when all three files exist. |
| `demo-thumbnail.webp` | 1280 x 720, 16:9 | Approved video poster |
| `demo-video.mp4` | 1920 x 1080, 16:9 | Approved product demonstration with captions |
| `og-image.png` | 1200 x 630, 1.91:1 | Approved branded social sharing image |

Obtain consent for identifiable people and their photographs. Do not represent illustrations or unrelated stock photography as actual AI results.

The comparison and video sections are enabled during a build when their complete asset sets are present. Comparison images are served directly, so size and compress them before adding them. Rebuild after adding approved files.
