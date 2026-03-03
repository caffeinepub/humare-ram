# Humare Ram

## Current State
The event page has a hero section with YouTube background video, rotating banner slides, a stay updated form with countdown, about section, cast bubbles (using AI-generated placeholder images), media gallery (using AI-generated placeholder images), USA debut section, ticker banner, and footer.

## Requested Changes (Diff)

### Add
- All 16 uploaded real production photos as actual gallery images in MediaGallerySection
- Real cast photos mapped to specific performers using uploaded images (e.g., Ashutosh Rana as Ravan, Rahull R. Bhuchar as Ram, Danish Akhtar as Hanuman, Tarun Khanna as Shiva, Harleen Kaur Rekhi as Sita, etc.)

### Modify
- MediaGallerySection: Replace all AI-generated gallery image paths with the 16 uploaded real production stills from `/assets/uploads/`
- CastArtistsSection: Replace AI-generated artist avatar image paths with appropriate uploaded photos that match each character's visual appearance
- The cast section should show Harleen Kaur Rekhi as Mata Sita (not Amrita Parihar, per latest cast list)

### Remove
- Nothing to remove

## Implementation Plan
1. Update MediaGallerySection to use all 16 uploaded images as real gallery photos with proper labels
2. Update CastArtistsSection to use uploaded photos matched to characters:
   - Ashutosh Rana (Ravan): IMG_6877-min-14 or IMG_6743-min-min-16 (man in elaborate white/gold Ravan costume on throne)
   - Rahull R. Bhuchar (Ram): IMG_2726-min-12 or IMG_3098-min-min-13 (man in saffron/orange costume as Ram)
   - Danish Akhtar (Hanuman): IMG_9897-min-4 or IMG_3118-min-min-7 (man in golden Hanuman costume with mace)
   - Tarun Khanna (Lord Shiva): IMG_1833-min-1 (man as Shiva with trishul in purple smoke)
   - Harleen Kaur Rekhi (Sita): IMG_2055-min-10 or IMG_2988-min-11 (woman in bridal costume)
3. Build and validate
