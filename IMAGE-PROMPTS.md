# honk: every image prompt in one file

33 pictures in 9 batches. Photos 1 to 25 are the ones the site needs, and photo 11 is the moving picture in the footer. Photos 26 to 33 are optional backgrounds.

## How to use it

1. Copy the whole quoted block under a picture into your image tool. Each block works on its own.
2. Save the result under the file name in its heading, for example `1-the-pondbury-window-at-3-am.jpg`.
3. Send it in the project at full size, or run `npm run photos -- <folder>` on the folder it is in. That takes the Gemini sparkle out of the corner and makes the sharp, light versions the site uses.

**File names:** each one starts with its number in this file, followed by what it shows. The numbers run from 1 to 33 with no gaps, so it is easy to see which pictures are still missing. The site goes by the words and ignores the number, so `1-the-pondbury-window-at-3-am.jpg` and `the-pondbury-window-at-3-am.jpg` both work. JPG, PNG, WebP and AVIF all work.

Sizes are the smallest that look sharp. Larger is fine in the same shape, and there is no need to compress anything first.

## Batches

Make each batch in one sitting, with the same tool and settings, so its pictures belong together.

| Batch | Photos | What must match |
|---|---|---|
| 1. Pondbury after dark | 1 to 8 | The same restaurant on the same rainy night: wet tarmac, pink and red neon, warm yellow window light and near-black shadows. Make photo 1 first and give it to your image tool as the reference for the building in all the others, here and in later batches. |
| 2. Inside the Pondbury kitchen | 9 and 10 | The same kitchen: brushed steel, square cream wall tiles with a tomato-red stripe, warm lamps and real grease and steam. |
| 3. Lit up at dusk | 11 to 14 | Late dusk: deep violet at the top of the sky, magenta, then a thin band of burnt orange, with warm yellow electric light. The restaurant in photo 11 is the one from photo 1. |
| 4. Out and about by day | 15 to 19 | Soft natural daylight, slightly faded colour, the feel of one roll of film from one spring week. The restaurant in photo 15 is the one from photo 1. |
| 5. Food in hard light | 20 to 25 | One hard, sunny light from the upper left with crisp shadows, saturated paper colours, and food that looks cooked and eaten, not modelled. The dishes must match the food already on the site. |
| 6. Picnic in daylight (optional) | 26 and 27 | The same warm mid-morning sun, coming from the upper left. |
| 7. Cold and clean (optional) | 28 and 29 | Cool, crisp light on wet or glossy surfaces. |
| 8. Hot kitchen surfaces (optional) | 30 and 31 | Warm, low light raking across food and steel. |
| 9. Night surfaces (optional) | 32 and 33 | The same night, lit only by neon and the glow of the town. |

## How the pictures are cropped

Most photos are shown whole, in the shape given, with slightly rounded corners added by the site. These are different, and their prompts already allow for it:

- **Photos 14 and 20** fill the whole screen. A phone shows only the middle 26% of the width of photo 20 and the 29% around the sign in photo 14, and giant words cover the lower left.
- **Photos 1 and 10** run the full width and lose a little at the top and bottom on wide screens.
- **Photo 11** shows its full width but only about the lower 60% of its height on wide screens. Phones show the full height and roughly the part from 40% to 90% of the width.
- **Photos 26 to 33** fill the whole screen behind words and moving objects. A phone shows about the middle 30% of the width, so they are surfaces with no single subject that could be cut in half. A thin veil of the section's colour goes over each one.

Photos 2, 4, 5, 6, 7, 8, 9, 17, 18, 19 and 24 appear in black and white first, then turn to colour under the pointer. On a phone they stay black and white. Make them in full colour, but with strong light and dark shapes.

## Rules for the edges

- The photo runs off all four sides: no border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette. It must never look like a photo of a printed picture.
- A prompt cannot remove a mark that the tool itself stamps in a corner. The Gemini sparkle is the exception: `npm run photos` takes it out cleanly. For any other mark, make the picture again or use another tool.

## Rules for people and words

- Nobody faces the camera and no face is visible, not even a blurred one. There are people in photos 4, 7, 8 and 19, and only hands in photos 10 and 25.
- Leave all signs, cups and cartons blank. Image tools misspell, and the site already says honk everywhere.

---

# Batch 1: Pondbury after dark (photos 1 to 8)

**What must match:** the same restaurant on the same rainy night: wet tarmac, pink and red neon, warm yellow window light and near-black shadows. Make photo 1 first and give it to your image tool as the reference for the building in all the others, here and in later batches.

## 1. `1-the-pondbury-window-at-3-am.jpg`

**Shows:** The Pondbury window at 3 am, light on the road.

**Where:** the night shift page, a full-width band under the title. Shown at full width. A wide desktop screen trims a little off the top and bottom.

**Size:** 1800 x 1000, 9:5.

> Wide photograph at 3 am of a small 1970s American-style drive-thru burger restaurant, low and flat-roofed, with cream painted walls, a tomato-red (#F0371E) roof band, one wide serving window and a large worn fibreglass burger sitting slightly crooked on the roof, seen from the far side of a quiet country road. The serving window is the only bright thing for miles: it throws a long, uneven panel of yellow light across the lane, the kerb and the wet road towards us. The neon is off. A stool and a milk crate stand by the wall.
>
> COMPOSITION: camera at eye level, off to the left so the building shows its front and a sliver of its side; the window sits right of centre at about 62% of the width, the light falls towards the lower left, the left third is dark hedge and road.
>
> LIGHT: warm window light only, a near-black sky (#0C0807) with a faint plum tint.
>
> No people, no cars, no animals.
>
> EDGE TO EDGE: the photo fills the canvas to all four edges and runs off every side.
>
> STYLE: real photograph, 35 mm lens, f/4, fine natural grain, natural contrast, rich but believable colour, small signs of wear. Aspect ratio 9:5, 1800 x 1000.
>
> AVOID: mirrored halves, a centred subject, matching pairs, tidy rows, a one-point straight-on view, a catalogue-perfect look, plastic-looking surfaces, illustration or 3D-render look, HDR glow, faces, invented words, a white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette, watermark, logo, sparkle or text in a corner, a photo of a printed or framed picture.

## 2. `2-drive-thru-lane-at-2-am.jpg`

**Shows:** Drive-thru lane at 2 am, wet tarmac.

**Where:** main page, the night tunnel, first picture. Shown whole, flying towards the visitor. On a phone it is only about 240 px wide, so keep the shapes big and simple. Black and white until hovered.

**Size:** 1500 x 1000, 3:2.

> Photograph of an empty drive-thru lane at 2 am, just after rain, beside a small 1970s American-style drive-thru burger restaurant, low and flat-roofed, with cream painted walls, a tomato-red (#F0371E) roof band, one wide serving window and a large worn fibreglass burger sitting slightly crooked on the roof. The wet tarmac fills most of the picture and carries long broken streaks of pink (#FF9EC7) and tomato-red neon and a warm yellow patch from the serving window. A worn cream lane line and one shallow puddle.
>
> COMPOSITION: camera at knee height, turned about 25 degrees to the lane so it sweeps in from the lower left and bends away behind the building; the lit window sits right of centre in the upper half; the far left stays dark.
>
> LIGHT: neon from an unseen sign on the right, warm light from the window, a black sky with no moon.
>
> No people.
>
> EDGE TO EDGE: the photo fills the canvas to all four edges and runs off every side.
>
> STYLE: real photograph, 35 mm lens, f/4, fine natural grain, natural contrast, rich but believable colour, small signs of wear. Aspect ratio 3:2, 1500 x 1000.
>
> AVOID: mirrored halves, a centred subject, matching pairs, tidy rows, a one-point straight-on view, a catalogue-perfect look, plastic-looking surfaces, illustration or 3D-render look, HDR glow, faces, invented words, a white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette, watermark, logo, sparkle or text in a corner, a photo of a printed or framed picture.

## 3. `3-car-at-the-speaker-post.jpg`

**Shows:** A car at the speaker post, tail lights on.

**Where:** the drive-thru page, beside "the goose has right of way". Shown whole.

**Size:** 1600 x 1000, 16:10.

> Photograph at night of an older blue car stopped at a waist-high mustard-yellow (#FFB71B) order post with a round, scratched steel speaker grille in the lane of a small 1970s American-style drive-thru burger restaurant, low and flat-roofed, with cream painted walls, a tomato-red (#F0371E) roof band, one wide serving window and a large worn fibreglass burger sitting slightly crooked on the roof. We see the car from behind and to one side, its red tail lights glowing on the wet tarmac, a little exhaust in the cold air. The lit serving window waits further along the lane.
>
> COMPOSITION: camera low at the kerb behind the car and to its left; the car sits left of centre and points away to the right, the post stands just right of centre, the building is cut by the right edge.
>
> LIGHT: red tail lights in the foreground, warm yellow from the window, a trace of pink neon.
>
> No people; the car windows are dark. No readable number plate.
>
> EDGE TO EDGE: the photo fills the canvas to all four edges and runs off every side.
>
> STYLE: real photograph, 35 mm lens, f/4, fine natural grain, natural contrast, rich but believable colour, small signs of wear. Aspect ratio 16:10, 1600 x 1000.
>
> AVOID: mirrored halves, a centred subject, matching pairs, tidy rows, a one-point straight-on view, a catalogue-perfect look, plastic-looking surfaces, illustration or 3D-render look, HDR glow, faces, invented words, a white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette, watermark, logo, sparkle or text in a corner, a photo of a printed or framed picture.

## 4. `4-cook-passing-a-bag-out-of-the-window.jpg`

**Shows:** Cook seen from behind, passing a bag out of the window.

**Where:** main page, the night tunnel, second picture. Shown whole. Black and white until hovered.

**Size:** 1500 x 1000, 3:2.

> Photograph taken inside a small 1970s American-style drive-thru burger restaurant, low and flat-roofed, with cream painted walls, a tomato-red (#F0371E) roof band, one wide serving window and a large worn fibreglass burger sitting slightly crooked on the roof, at 2 am, of one cook seen from behind, leaning out through the serving window to pass a folded brown paper bag to somebody in the dark outside. The cook wears a tomato-red cap, a cream short-sleeved shirt and a mustard-yellow apron. Beyond the window only wet black tarmac and a smear of pink neon.
>
> COMPOSITION: camera behind the cook and to the left at shoulder height; the cook fills the area right of centre and leans out to the right, the bag is near the right third, a steel counter with crumpled wrappers and one tipped cup runs out of the lower left.
>
> LIGHT: one warm lamp above the window, cold pink neon on the edge of the cap and sleeve, the kitchen side darker.
>
> One person, seen only from behind. No face, no profile, no reflection of a face in the glass; the customer is not visible.
>
> EDGE TO EDGE: the photo fills the canvas to all four edges and runs off every side.
>
> STYLE: real photograph, 35 mm lens, f/4, fine natural grain, natural contrast, rich but believable colour, small signs of wear. Aspect ratio 3:2, 1500 x 1000.
>
> AVOID: mirrored halves, a centred subject, matching pairs, tidy rows, a one-point straight-on view, a catalogue-perfect look, plastic-looking surfaces, illustration or 3D-render look, HDR glow, faces, invented words, a white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette, watermark, logo, sparkle or text in a corner, a photo of a printed or framed picture.

## 5. `5-taxi-light-by-the-order-speaker.jpg`

**Shows:** Taxi roof light beside the order speaker.

**Where:** main page, the night tunnel, fourth picture. Shown whole. Black and white until hovered.

**Size:** 1500 x 1000, 3:2.

> Photograph at 2 am of an old black taxi stopped beside a waist-high mustard-yellow (#FFB71B) order post with a round, scratched steel speaker grille. Only the wet roof of the car, its small glowing amber roof light with no lettering, and the top of the driver's window are visible. Behind it, out of focus, warm window light and pink neon.
>
> COMPOSITION: camera just above roof height, looking across the car at an angle; the glowing roof light sits left of centre, the post leans in slightly from the right and is cut by the bottom edge, at a different height from the light.
>
> LIGHT: amber roof light, pink neon rim from behind, rain drops shining on the paint.
>
> No people; the car window is dark and nobody can be seen inside.
>
> EDGE TO EDGE: the photo fills the canvas to all four edges and runs off every side.
>
> STYLE: real photograph, 50 mm lens, f/2.8, fine natural grain, natural contrast, rich but believable colour, small signs of wear. Aspect ratio 3:2, 1500 x 1000.
>
> AVOID: mirrored halves, a centred subject, matching pairs, tidy rows, a one-point straight-on view, a catalogue-perfect look, plastic-looking surfaces, illustration or 3D-render look, HDR glow, faces, invented words, a white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette, watermark, logo, sparkle or text in a corner, a photo of a printed or framed picture.

## 6. `6-neon-goose-sign-half-lit.jpg`

**Shows:** Neon goose sign, half lit.

**Where:** main page, the night tunnel, third picture. Shown whole. Black and white until hovered.

**Size:** 1500 x 1000, 3:2.

> Close photograph of a hand-bent neon sign in the shape of a goose in side view, neck stretched forward and beak wide open. The neck, head and beak glow in tomato red and pink; the tubes of the body and one foot are dead and grey. Rusty clips, trailing black cable and rain drops on the glass tubes, fixed to a cream wall with flaking paint.
>
> COMPOSITION: camera below the sign and turned about 20 degrees, the goose leaning towards the upper right, its lit head right of centre, dead tubes and stained wall filling the left.
>
> LIGHT: only the neon itself, a soft glow on the wet wall that fades unevenly.
>
> No people, no letters or numbers.
>
> EDGE TO EDGE: the photo fills the canvas to all four edges and runs off every side.
>
> STYLE: real photograph, 50 mm lens, f/2.8, fine natural grain, natural contrast, rich but believable colour, small signs of wear. Aspect ratio 3:2, 1500 x 1000.
>
> AVOID: mirrored halves, a centred subject, matching pairs, tidy rows, a one-point straight-on view, a catalogue-perfect look, plastic-looking surfaces, illustration or 3D-render look, HDR glow, faces, invented words, a white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette, watermark, logo, sparkle or text in a corner, a photo of a printed or framed picture.

## 7. `7-two-friends-eating-on-a-car-bonnet.jpg`

**Shows:** Two friends eating on a car bonnet, backs to camera.

**Where:** main page, the night tunnel, sixth picture. Shown whole. Black and white until hovered.

**Size:** 1500 x 1000, 3:2.

> Photograph at 2 am of two friends sitting on the bonnet of an old hatchback in the car park of a small 1970s American-style drive-thru burger restaurant, low and flat-roofed, with cream painted walls, a tomato-red (#F0371E) roof band, one wide serving window and a large worn fibreglass burger sitting slightly crooked on the roof, seen from behind, eating. One leans back on a hand, the other is hunched forward over a burger; an open red fries carton sits between them, nearer to one. They wear ordinary jackets of different colours.
>
> COMPOSITION: camera behind them and to the left at chest height; the pair sit left of centre at different heights, the glowing restaurant is small and off to the upper right, wet tarmac fills the lower right.
>
> LIGHT: both are dark shapes edged with pink and warm yellow light from the restaurant.
>
> Two people, seen only from behind, heads turned away from the camera. No faces, no profiles.
>
> EDGE TO EDGE: the photo fills the canvas to all four edges and runs off every side.
>
> STYLE: real photograph, 50 mm lens, f/2.8, fine natural grain, natural contrast, rich but believable colour, small signs of wear. Aspect ratio 3:2, 1500 x 1000.
>
> AVOID: mirrored halves, a centred subject, matching pairs, tidy rows, a one-point straight-on view, a catalogue-perfect look, plastic-looking surfaces, illustration or 3D-render look, HDR glow, faces, invented words, a white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette, watermark, logo, sparkle or text in a corner, a photo of a printed or framed picture.

## 8. `8-night-crew-on-the-back-step.jpg`

**Shows:** The night crew on the back step, seen from behind.

**Where:** the flock page, beside "come and be loud". Shown whole. Black and white until hovered.

**Size:** 1600 x 1000, 16:10.

> Photograph at the end of a night shift of four restaurant workers sitting and standing around the concrete back step of a small 1970s American-style drive-thru burger restaurant, low and flat-roofed, with cream painted walls, a tomato-red (#F0371E) roof band, one wide serving window and a large worn fibreglass burger sitting slightly crooked on the roof, seen from behind as they look out over the empty wet car park. They wear a tomato-red cap, a cream short-sleeved shirt and a mustard-yellow apron; one cap is pushed back, one apron is slung over a shoulder, one person holds a paper cup. An open back door spills light across the step, next to a stack of bread trays.
>
> COMPOSITION: camera inside the car park side wall at an angle; three people bunch together left of centre at different heights and one stands apart to the right; the door is cut by the left edge.
>
> LIGHT: warm light from the door behind them, the first weak blue of morning in the sky.
>
> Four adults of different builds and skin tones, all seen from behind. No faces, no profiles.
>
> EDGE TO EDGE: the photo fills the canvas to all four edges and runs off every side.
>
> STYLE: real photograph, 35 mm lens, f/4, fine natural grain, natural contrast, rich but believable colour, small signs of wear. Aspect ratio 16:10, 1600 x 1000.
>
> AVOID: mirrored halves, a centred subject, matching pairs, tidy rows, a one-point straight-on view, a catalogue-perfect look, plastic-looking surfaces, illustration or 3D-render look, HDR glow, faces, invented words, a white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette, watermark, logo, sparkle or text in a corner, a photo of a printed or framed picture.

---

# Batch 2: Inside the Pondbury kitchen (photos 9 and 10)

**What must match:** the same kitchen: brushed steel, square cream wall tiles with a tomato-red stripe, warm lamps and real grease and steam.

## 9. `9-steam-rolling-off-the-grill-hood.jpg`

**Shows:** Steam rolling off the grill hood.

**Where:** main page, the night tunnel, fifth picture. Shown whole. Black and white until hovered.

**Size:** 1500 x 1000, 3:2.

> Photograph of thick steam and smoke rolling up from a hot flat-top grill into a big dented steel extractor hood in a small burger kitchen at night. Four or five beef patties of slightly different sizes hiss on the steel below, one with orange cheese just starting to slump. A scraper lies across the edge.
>
> COMPOSITION: camera low at the corner of the grill, turned about 30 degrees; the steam climbs from the lower left to the upper right in one lopsided plume, the hood cuts across the top at a slant.
>
> LIGHT: one warm lamp behind the steam so its edges glow orange (#FF7A1F), everything else dark steel.
>
> No people.
>
> EDGE TO EDGE: the photo fills the canvas to all four edges and runs off every side.
>
> STYLE: real photograph, 35 mm lens, f/4, fine natural grain, natural contrast, rich but believable colour, small signs of wear. Aspect ratio 3:2, 1500 x 1000.
>
> AVOID: mirrored halves, a centred subject, matching pairs, tidy rows, a one-point straight-on view, a catalogue-perfect look, plastic-looking surfaces, illustration or 3D-render look, HDR glow, faces, invented words, a white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette, watermark, logo, sparkle or text in a corner, a photo of a printed or framed picture.

## 10. `10-kitchen-line-at-full-speed.jpg`

**Shows:** The line at full speed, motion blur on the hands.

**Where:** the kitchen page, a full-width band under "hot side, cold side, no quiet side". Shown at full width. Computer screens trim up to 9% off the top and 9% off the bottom, so keep the hands away from both.

**Size:** 1600 x 1000, 16:10.

> Wide photograph along the working line of a small burger kitchen at full speed. Three cooks' forearms and hands reach across a steel counter: one lays orange cheese on a smashed patty, one drops lettuce on a sesame bun, one snatches a red fries carton. The hands are streaked with motion blur; the counter, buns and patties stay sharp. Scattered salt, crumbs, a smear of mustard, order slips curling on a rail with no readable writing.
>
> COMPOSITION: camera at counter height looking down the line at an angle; hands enter from the right and from the top at different depths, the nearest hand is left of centre, the far end of the counter falls away to the upper right.
>
> LIGHT: warm heat lamps overhead, cool daylight from a door far off on the right.
>
> Only hands and forearms, cream sleeves rolled up. No heads, no faces. Every hand has five natural fingers.
>
> EDGE TO EDGE: the photo fills the canvas to all four edges and runs off every side.
>
> STYLE: real photograph, 35 mm lens, f/5.6, 1/15 second, fine natural grain, natural contrast, rich but believable colour, small signs of wear. Aspect ratio 16:10, 1600 x 1000.
>
> AVOID: mirrored halves, a centred subject, matching pairs, tidy rows, a one-point straight-on view, a catalogue-perfect look, plastic-looking surfaces, illustration or 3D-render look, HDR glow, faces, invented words, a white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette, watermark, logo, sparkle or text in a corner, a photo of a printed or framed picture.

---

# Batch 3: Lit up at dusk (photos 11 to 14)

**What must match:** late dusk: deep violet at the top of the sky, magenta, then a thin band of burnt orange, with warm yellow electric light. The restaurant in photo 11 is the one from photo 1.

## 11. `11-pondbury-drive-thru-across-the-pond.jpg`

**Shows:** The Pondbury drive-thru lit up at dusk on the far bank of a pond.

**Where:** the bottom of every page.

**Size:** 2400 x 1000, 12:5.

**How it is used:**
- The site makes the water. It mirrors the photo below its bottom edge and ripples the reflection, so the photo itself must have no water in it and must end exactly at the shoreline.
- Wide screens show the full width and only about the lower 60% of the height. Phones show the full height and roughly the part from 40% to 90% of the width.
- The big red "honk" stands in front of the left 60%, so that side stays dark and quiet.

> Wide cinematic photograph, aspect ratio 12:5, of a small 1970s American-style drive-thru burger restaurant at late dusk, seen from across a pond at about 60 metres, eye level, slightly off-axis from the left so the building shows its front and a sliver of its side.
>
> COMPOSITION: the low, flat-roofed cream building with a tomato-red roof band sits in the right third, its centre about 74% of the way across, its base resting just above the bottom edge of the frame. Its roofline stays in the lower half of the picture. A large, worn fibreglass burger stands slightly crooked on the roof. A tall mustard-yellow sign with no lettering stands to the right of the building at about 93% of the width. One older blue car waits at the serving window, tail lights on. The left 60% is only a dark, uneven treeline with two or three small distant lamp posts at irregular spacing, no buildings, nothing bright. The upper 40% is empty sky.
>
> LIGHT: warm yellow light pours from the serving window and a sagging string of bulbs along the roof, one bulb out. The sky runs from deep violet at the top through magenta to a thin band of burnt orange right behind the treeline. Low mist sits along the grass. A few early stars.
>
> BOTTOM EDGE: the frame ends on a thin, dark strip of grass bank and reeds running straight and level across the full width. No water, no reflection, no road in the foreground.
>
> EDGE TO EDGE: the photo fills the canvas to all four edges.
>
> STYLE: real photograph, 50mm lens, f/4, fine film grain, natural contrast, rich but believable colour, slightly damp evening air, small signs of age on the building.
>
> AVOID: water, pond, puddles, reflections, people facing the camera, faces, readable text, logos, letters, watermark, sparkle in a corner, border, frame, rounded corners, letterbox bars, vignette box, centred building, mirrored or symmetrical layout, evenly spaced lamps, straight-on view, illustration, 3D render look, HDR look, blown-out windows.

## 12. `12-tallow-hill-rooftop-lane-at-dusk.jpg`

**Shows:** Tallow Hill rooftop lane at dusk.

**Where:** main page, the map, the Tallow Hill card. Shown whole, but small: about 390 px wide on a computer and 180 px on a phone. One bold shape reads best.

**Size:** 1200 x 900, 4:3.

> Photograph at dusk of a tiny drive-thru burger hut on the open top level of a concrete multi-storey car park: a cream cabin with a tomato-red roof band and one glowing window, a single painted lane curling round it, and a hilly town with scattered lights far below.
>
> COMPOSITION: camera on the same roof at an angle; the hut sits right of centre and slightly turned, the painted lane sweeps in from the lower left, a leaning lamp post and the parapet cut across at a slant.
>
> LIGHT: warm window light against a violet and orange dusk sky, puddles left from earlier rain.
>
> No people, no cars, no letters or numbers.
>
> EDGE TO EDGE: the photo fills the canvas to all four edges and runs off every side.
>
> STYLE: real photograph, 35 mm lens, f/4, fine natural grain, natural contrast, rich but believable colour, small signs of wear. Aspect ratio 4:3, 1200 x 900.
>
> AVOID: mirrored halves, a centred subject, matching pairs, tidy rows, a one-point straight-on view, a catalogue-perfect look, plastic-looking surfaces, illustration or 3D-render look, HDR glow, faces, invented words, a white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette, watermark, logo, sparkle or text in a corner, a photo of a printed or framed picture.

## 13. `13-honk-truck-lit-up-in-a-field.jpg`

**Shows:** The honk truck lit up in a field.

**Where:** the parties page, beside "we also clean up". Shown whole.

**Size:** 1600 x 1000, 16:10.

> Photograph at dusk of a boxy old food truck parked in a mown field for a party, painted tomato red below and cream above, with a mustard-yellow awning open over its glowing hatch. A sagging string of bulbs runs from the truck to a crooked pole, a few folding chairs stand about at random, one tipped over, and there are paper crowns on the grass.
>
> COMPOSITION: camera about 15 metres away, low in the grass and off to the truck's front corner; the truck sits left of centre and angled away, the string of bulbs droops to the right at uneven spacing.
>
> LIGHT: warm light from the hatch spreading over the grass, violet and orange sky, a little mist by the far hedge.
>
> No people, no letters or numbers on the truck.
>
> EDGE TO EDGE: the photo fills the canvas to all four edges and runs off every side.
>
> STYLE: real photograph, 35 mm lens, f/4, fine natural grain, natural contrast, rich but believable colour, small signs of wear. Aspect ratio 16:10, 1600 x 1000.
>
> AVOID: mirrored halves, a centred subject, matching pairs, tidy rows, a one-point straight-on view, a catalogue-perfect look, plastic-looking surfaces, illustration or 3D-render look, HDR glow, faces, invented words, a white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette, watermark, logo, sparkle or text in a corner, a photo of a printed or framed picture.

## 14. `14-motorway-goose-sign-at-night.jpg`

**Shows:** The motorway sign at night.

**Where:** the locations page, a full-screen picture under the words "look for the goose". Fills the screen. A phone shows only the middle 29% of the width. The two lines of giant cream lettering cover the lower left, about 60% of the width and the bottom 60% of the height, with a dark fade behind them.

**Size:** 1600 x 1000, 16:10.

> Photograph at blue dusk of a tall roadside sign beside a motorway: a single steel pole carrying one tomato-red panel with a plain cream goose shape on it, in side view, neck stretched and orange beak open. The panel is lit from inside, one corner a little dimmer than the rest. Far below, blurred trails of white and red traffic and a dark tree line.
>
> COMPOSITION: camera at the roadside looking up at an angle, so the panel is seen slightly from the left; the whole panel sits between 48% and 63% of the width and in the upper 40% of the height; the lower left is dark verge and road with nothing important in it.
>
> LIGHT: the glowing panel is the brightest thing by far, sky deep violet falling to a thin orange band.
>
> No people, no words, letters, arrows or numbers on any sign.
>
> EDGE TO EDGE: the photo fills the canvas to all four edges and runs off every side.
>
> STYLE: real photograph, 50 mm lens, two-second exposure, fine natural grain, natural contrast, rich but believable colour, small signs of wear. Aspect ratio 16:10, 1600 x 1000.
>
> AVOID: mirrored halves, a centred subject, matching pairs, tidy rows, a one-point straight-on view, a catalogue-perfect look, plastic-looking surfaces, illustration or 3D-render look, HDR glow, faces, invented words, a white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette, watermark, logo, sparkle or text in a corner, a photo of a printed or framed picture.

---

# Batch 4: Out and about by day (photos 15 to 19)

**What must match:** soft natural daylight, slightly faded colour, the feel of one roll of film from one spring week. The restaurant in photo 15 is the one from photo 1.

## 15. `15-pondbury-drive-thru-from-across-the-road.jpg`

**Shows:** The Pondbury drive-thru from across the road.

**Where:** main page, the map, the Pondbury card. Shown whole, but small: about 390 px wide on a computer and 180 px on a phone.

**Size:** 1200 x 900, 4:3.

> Photograph in bright morning light of a small 1970s American-style drive-thru burger restaurant, low and flat-roofed, with cream painted walls, a tomato-red (#F0371E) roof band, one wide serving window and a large worn fibreglass burger sitting slightly crooked on the roof, seen from across a country road, with a tall mustard-yellow sign with no lettering beside it. Reeds along a ditch, a patched road, one traffic cone knocked over by the lane.
>
> COMPOSITION: camera at eye level and off to the left so the building shows its front and a sliver of its side; the building sits right of centre, the road slants from the lower left to the right edge, open sky upper left.
>
> LIGHT: clear sun from the upper left, a few torn clouds.
>
> No people, no cars, no letters.
>
> EDGE TO EDGE: the photo fills the canvas to all four edges and runs off every side.
>
> STYLE: real photograph, 35 mm lens, f/4, fine natural grain, natural contrast, rich but believable colour, small signs of wear. Aspect ratio 4:3, 1200 x 900.
>
> AVOID: mirrored halves, a centred subject, matching pairs, tidy rows, a one-point straight-on view, a catalogue-perfect look, plastic-looking surfaces, illustration or 3D-render look, HDR glow, faces, invented words, a white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette, watermark, logo, sparkle or text in a corner, a photo of a printed or framed picture.

## 16. `16-saltmarsh-pier-kiosk-with-gulls.jpg`

**Shows:** Saltmarsh Pier kiosk with gulls.

**Where:** main page, the map, the Saltmarsh Pier card. Shown whole, but small: about 390 px wide on a computer and 180 px on a phone.

**Size:** 1200 x 900, 4:3.

> Photograph of a small wooden burger kiosk on a weathered seaside pier, painted cream with tomato-red trim and a mustard-yellow awning flapping in the wind. Five or six gulls at different heights: two in the air, one on the roof, the rest on the boards arguing over a dropped fry.
>
> COMPOSITION: camera low on the boards and turned to the pier, planks running diagonally; the kiosk sits left of centre, the gulls scatter to the right, the grey-green sea and horizon tilt in behind at the far right.
>
> LIGHT: windy, bright and overcast with one break of sun on the kiosk.
>
> No people, no letters or numbers.
>
> EDGE TO EDGE: the photo fills the canvas to all four edges and runs off every side.
>
> STYLE: real photograph, 35 mm lens, f/4, fine natural grain, natural contrast, rich but believable colour, small signs of wear. Aspect ratio 4:3, 1200 x 900.
>
> AVOID: mirrored halves, a centred subject, matching pairs, tidy rows, a one-point straight-on view, a catalogue-perfect look, plastic-looking surfaces, illustration or 3D-render look, HDR glow, faces, invented words, a white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette, watermark, logo, sparkle or text in a corner, a photo of a printed or framed picture.

## 17. `17-goose-in-front-of-a-hatchback.jpg`

**Shows:** A goose standing in front of a hatchback.

**Where:** the story page, beside "we have never served goose". Shown whole, tall shape, opening from a circle. Black and white until hovered.

**Size:** 1000 x 1250, 4:5.

> Photograph of one large white goose standing in a drive-thru lane directly in the way of an old dark green (#1E7A46) hatchback, refusing to move. Neck up, orange beak slightly open, one foot half lifted, feathers a little ruffled and muddy near the belly. A single fry lies on the ground.
>
> COMPOSITION: camera at goose height, a couple of metres away and off to the side; the goose stands left of centre in the lower two thirds, the car is behind it to the right, cut by the right edge, its headlamp higher than the goose's head.
>
> LIGHT: soft overcast daylight, damp tarmac.
>
> No people; the windscreen reflects only sky. No readable number plate.
>
> EDGE TO EDGE: the photo fills the canvas to all four edges and runs off every side.
>
> STYLE: real photograph, 85 mm lens, f/4, fine natural grain, natural contrast, rich but believable colour, small signs of wear. Aspect ratio 4:5, 1000 x 1250.
>
> AVOID: mirrored halves, a centred subject, matching pairs, tidy rows, a one-point straight-on view, a catalogue-perfect look, plastic-looking surfaces, illustration or 3D-render look, HDR glow, faces, invented words, a white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette, watermark, logo, sparkle or text in a corner, a photo of a printed or framed picture.

## 18. `18-parking-lot-with-one-red-car.jpg`

**Shows:** Parking lot from above, one red car.

**Where:** the gallery page, second picture. Shown whole. It also opens larger when clicked. Black and white until hovered.

**Size:** 1500 x 1000, 3:2.

> Aerial photograph of an old, nearly empty car park with one tomato-red car parked across two bays. Cracked asphalt with patches of different greys, worn cream bay lines, weeds, an oil stain, one stray shopping trolley and the long shadow of a lamp post.
>
> COMPOSITION: camera high up and slightly off vertical, turned so the bay lines run diagonally; the red car sits in the upper right third at an angle to its bay, the lines are broken and uneven, the lower left is bare asphalt.
>
> LIGHT: low late-afternoon sun, long shadows towards the lower left.
>
> No people, no other cars, no painted letters or numbers.
>
> EDGE TO EDGE: the photo fills the canvas to all four edges and runs off every side.
>
> STYLE: real photograph, drone photograph, 35 mm lens, f/8, natural contrast, rich but believable colour, small signs of wear. Aspect ratio 3:2, 1500 x 1000.
>
> AVOID: mirrored halves, a centred subject, matching pairs, tidy rows, a one-point straight-on view, a catalogue-perfect look, plastic-looking surfaces, illustration or 3D-render look, HDR glow, faces, invented words, a white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette, watermark, logo, sparkle or text in a corner, a photo of a printed or framed picture.

## 19. `19-hand-painting-the-goose-sign.jpg`

**Shows:** Hand painting the goose sign.

**Where:** the honk times page, on the story "who paints the goose?". Shown whole, tall shape. Black and white until hovered.

**Size:** 1000 x 1250, 4:5.

> Photograph of a sign painter in her workshop, seen from behind over the right shoulder, painting a large cream goose in side view on a tomato-red board. The orange feet are only half painted and slightly wrong, with pencil lines showing. Paint-stained overalls, rolled sleeves, a brush in the right hand steadied on a wooden stick; jars, rags and a row of drips on the bench.
>
> COMPOSITION: camera behind and to one side; the painter is cropped at the shoulders and fills the lower right, the goose runs off towards the upper left, the board leans at an angle against the wall.
>
> LIGHT: cool window light from the left, dust in the air.
>
> One woman, seen from behind and cropped at the shoulders. No face, no profile. No letters on the board.
>
> EDGE TO EDGE: the photo fills the canvas to all four edges and runs off every side.
>
> STYLE: real photograph, 50 mm lens, f/4, fine natural grain, natural contrast, rich but believable colour, small signs of wear. Aspect ratio 4:5, 1000 x 1250.
>
> AVOID: mirrored halves, a centred subject, matching pairs, tidy rows, a one-point straight-on view, a catalogue-perfect look, plastic-looking surfaces, illustration or 3D-render look, HDR glow, faces, invented words, a white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette, watermark, logo, sparkle or text in a corner, a photo of a printed or framed picture.

---

# Batch 5: Food in hard light (photos 20 to 25)

**What must match:** one hard, sunny light from the upper left with crisp shadows, saturated paper colours, and food that looks cooked and eaten, not modelled. The dishes must match the food already on the site.

## 20. `20-whole-menu-from-above.jpg`

**Shows:** The whole menu laid out from above, messy.

**Where:** the menu page, a full-screen picture under the words "all of it, at once". Fills the screen. A laptop trims about 11% off the width. A phone shows only the middle 26% of the width. Two lines of giant cream lettering cover the lower left with a dark fade behind them, so the best food belongs in the middle and upper right.

**Size:** 1800 x 1000, 9:5.

> Photograph from above of a whole fast food menu dumped across a mustard-yellow (#FFB71B) table, mid-feast. A double cheeseburger on a glossy sesame bun with frilly lettuce and orange cheese; a crispy chicken burger with red and white slaw; plain red cartons of thick-cut fries, one tipped over; lattice-cut waffle fries; craggy chicken tenders with a small white pot of red sauce; onion rings; a blue bowl of fries, white cheese curds and brown gravy; clear cups of red, orange, green and blue soda with cream lids and red-and-white striped straws; a pink and a chocolate shake with whipped cream and a cherry; an apple pie in a red sleeve; soft serve in a bright orange cone, melting. Crumbs, salt, sauce smears, crushed napkins, one bite taken here and there.
>
> COMPOSITION: the table is turned about 15 degrees to the frame and nothing lines up; the double cheeseburger, a red carton of fries and the red soda sit close together between 40% and 62% of the width in the upper half; dishes crowd the upper right and thin out to spills and crumbs at the lower left.
>
> LIGHT: hard sun from the upper left, short crisp shadows.
>
> No people, no hands. All packaging is plain, with no letters or logos.
>
> EDGE TO EDGE: the photo fills the canvas to all four edges and runs off every side.
>
> STYLE: real photograph, 35 mm lens, f/8, natural contrast, rich but believable colour, small signs of wear. Aspect ratio 9:5, 1800 x 1000.
>
> AVOID: mirrored halves, a centred subject, matching pairs, tidy rows, a one-point straight-on view, a catalogue-perfect look, plastic-looking surfaces, illustration or 3D-render look, HDR glow, faces, invented words, a white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette, watermark, logo, sparkle or text in a corner, a photo of a printed or framed picture.

## 21. `21-big-honk-cut-in-half.jpg`

**Shows:** Cross-section of the burger, cut in half.

**Where:** the big honk page, beside "hold it like you mean it". Shown whole, tall shape, and large: about 760 px wide on a laptop.

**Size:** 1000 x 1250, 4:5.

> Close photograph of a double cheeseburger cut in half with one clean but slightly crooked cut, the nearer half facing us so every layer shows. From the top: a glossy golden milk bun with uneven sesame seeds, frilly bright green lettuce, one very large round pickle slice, a slice of tomato, orange cheese, a thin smashed beef patty with dark lacy edges, more orange cheese, a second patty, dark burnt-onion jam, and a toasted bun base. Cheese stretches and drips, juice runs onto crumpled cream paper. The second half has slumped over behind it.
>
> COMPOSITION: camera at burger height, turned about 25 degrees to the cut; the near half sits left of centre and leans a little, the far half is higher up on the right and softer, a knife handle is cut by the lower right corner.
>
> LIGHT: hard light from the upper left, a deep tomato-red background with an uneven shadow.
>
> No people, no hands, no letters on the paper.
>
> EDGE TO EDGE: the photo fills the canvas to all four edges and runs off every side.
>
> STYLE: real photograph, 90 mm macro lens, f/8, natural contrast, rich but believable colour, small signs of wear. Aspect ratio 4:5, 1000 x 1250.
>
> AVOID: mirrored halves, a centred subject, matching pairs, tidy rows, a one-point straight-on view, a catalogue-perfect look, plastic-looking surfaces, illustration or 3D-render look, HDR glow, faces, invented words, a white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette, watermark, logo, sparkle or text in a corner, a photo of a printed or framed picture.

## 22. `22-fizz-pouring-over-ice.jpg`

**Shows:** Fizz pouring over ice, macro.

**Where:** the fizz lab page, beside "bubbles are the whole point". Shown whole, tall shape, opening from a circle, on a pink section.

**Size:** 1200 x 1500, 4:5.

> Macro photograph of cherry-red (#E0173F) soda being poured over ice in a clear cup. The stream twists in from above, hits a cracked ice cube and throws up foam, spray and hundreds of bubbles of very different sizes. Cloudy and clear ice, all different shapes, cold drops running down the outside of the cup.
>
> COMPOSITION: so close that the cup runs off the left and bottom edges; the stream enters from the upper right and lands left of centre, the splash leans to the right, one ice cube rises above the others.
>
> LIGHT: hard light from the upper left and a pale pink (#FF9EC7) background glowing through the liquid.
>
> No people, no hands, no bottle, no straw, no letters.
>
> EDGE TO EDGE: the photo fills the canvas to all four edges and runs off every side.
>
> STYLE: real photograph, 100 mm macro lens, f/8, 1/4000 second, natural contrast, rich but believable colour, small signs of wear. Aspect ratio 4:5, 1200 x 1500.
>
> AVOID: mirrored halves, a centred subject, matching pairs, tidy rows, a one-point straight-on view, a catalogue-perfect look, plastic-looking surfaces, illustration or 3D-render look, HDR glow, faces, invented words, a white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette, watermark, logo, sparkle or text in a corner, a photo of a printed or framed picture.

## 23. `23-fries-standing-on-end.jpg`

**Shows:** Fries standing on end, hard shadow.

**Where:** the gallery page, first picture. Shown whole, tall shape. It also opens larger when clicked.

**Size:** 1200 x 1500, 4:5.

> Photograph of about a dozen thick-cut fries standing on end like a small crooked skyline on tomato-red (#F0371E) paper. Different heights and thicknesses, brown blistered edges, coarse salt on the skins and scattered on the paper. One has fallen over, one leans on its neighbour.
>
> COMPOSITION: camera slightly above and off to the right; the fries bunch left of centre with one gap, and their long shadows stretch to the lower right and run out of the frame.
>
> LIGHT: one hard low sun from the upper left, razor-sharp shadows.
>
> No people, no hands, no packaging.
>
> EDGE TO EDGE: the photo fills the canvas to all four edges and runs off every side.
>
> STYLE: real photograph, 70 mm lens, f/11, natural contrast, rich but believable colour, small signs of wear. Aspect ratio 4:5, 1200 x 1500.
>
> AVOID: mirrored halves, a centred subject, matching pairs, tidy rows, a one-point straight-on view, a catalogue-perfect look, plastic-looking surfaces, illustration or 3D-render look, HDR glow, faces, invented words, a white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette, watermark, logo, sparkle or text in a corner, a photo of a printed or framed picture.

## 24. `24-row-of-shakes-one-missing.jpg`

**Shows:** Row of shakes, one missing.

**Where:** the gallery page, third picture. Shown whole. It also opens larger when clicked. Black and white until hovered.

**Size:** 1500 x 1000, 3:2.

> Photograph of milkshakes along a scratched cream diner counter: pink strawberry and dark chocolate in clear cups with plain cream paper bands, whipped cream, a cherry and red-and-white striped straws. There is an obvious gap where one has been taken, with only a wet ring and a dropped cherry left behind. One shake is half drunk, one has cream sliding down the side, and the straws point in different directions.
>
> COMPOSITION: camera low at the end of the counter, looking along it at an angle so the cups shrink away to the upper right; the gap sits just left of centre, spacing is uneven and the nearest cup is cut by the left edge.
>
> LIGHT: hard light from the upper left, long shadows across the counter, a sky-blue (#2367E8) wall behind.
>
> No people, no hands. The paper bands are blank, with no letters.
>
> EDGE TO EDGE: the photo fills the canvas to all four edges and runs off every side.
>
> STYLE: real photograph, 50 mm lens, f/5.6, natural contrast, rich but believable colour, small signs of wear. Aspect ratio 3:2, 1500 x 1000.
>
> AVOID: mirrored halves, a centred subject, matching pairs, tidy rows, a one-point straight-on view, a catalogue-perfect look, plastic-looking surfaces, illustration or 3D-render look, HDR glow, faces, invented words, a white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette, watermark, logo, sparkle or text in a corner, a photo of a printed or framed picture.

## 25. `25-pickle-slice-held-up-to-the-light.jpg`

**Shows:** Pickle slice held up to the light.

**Where:** the gallery page, fourth picture. Shown whole, square. It also opens larger when clicked.

**Size:** 1000 x 1000, 1:1.

> Macro photograph of one big crinkle-cut pickle slice held up against the sun by a thumb and finger at its edge. Light shines right through it: glowing yellow-green flesh, paler seeds in an irregular ring, dark green wrinkled skin, one drop of brine about to fall.
>
> COMPOSITION: the slice sits a little right of centre and is tilted, not a perfect circle; the fingers come in from the lower right corner; a soft flare of sun peeps past the upper left edge of the slice.
>
> LIGHT: strong backlight, a plain hot blue (#2367E8) sky behind.
>
> Only a thumb and one finger, natural skin and short nails. No face, no arm across the frame.
>
> EDGE TO EDGE: the photo fills the canvas to all four edges and runs off every side.
>
> STYLE: real photograph, 100 mm macro lens, f/8, natural contrast, rich but believable colour, small signs of wear. Aspect ratio 1:1, 1000 x 1000.
>
> AVOID: mirrored halves, a centred subject, matching pairs, tidy rows, a one-point straight-on view, a catalogue-perfect look, plastic-looking surfaces, illustration or 3D-render look, HDR glow, faces, invented words, a white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette, watermark, logo, sparkle or text in a corner, a photo of a printed or framed picture.

---

# Batch 6: Picnic in daylight (photos 26 and 27)

Optional. The site already has a drawn texture here, and the photo replaces it as soon as the file is in place.

**What must match:** the same warm mid-morning sun, coming from the upper left.

## 26. `26-lawn-from-above.jpg`

**Shows:** Lawn from above.

**Where:** main page, the green receipt section ("one fry, one goose").

**Size:** 2560 x 1600, 16:10.

> Photograph looking down at a real garden lawn, camera about one metre above the ground and tilted slightly off vertical. Thick, slightly overgrown grass in deep green (#1E7A46) with lighter lime tips. A few small white daisies and patches of clover scattered unevenly, more of them towards the upper left and almost none at the lower right. Some blades bent flat where somebody walked. Warm mid-morning sun from the upper left, short soft shadows between the blades, every blade sharp. COMPOSITION: no central subject; the density of the grass drifts across the frame, one worn patch sits off to the right. EDGE TO EDGE: grass fills the whole picture and runs off all four sides, with no border, frame, vignette or watermark. No people, no animals, no objects, no text. Natural colour, 50 mm lens, f/8, 2560 x 1600, 16:10.
>
> AVOID: mirrored halves, a centred subject, matching pairs, tidy rows, a one-point straight-on view, a catalogue-perfect look, plastic-looking surfaces, illustration or 3D-render look, HDR glow, faces, invented words, a white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette, watermark, logo, sparkle or text in a corner, a photo of a printed or framed picture.

## 27. `27-red-check-picnic-cloth.jpg`

**Shows:** Red check picnic cloth.

**Where:** main page, the order section ("ready? honk.").

**Size:** 2560 x 1600, 16:10.

> Photograph from above of a well-used red and cream gingham cotton picnic cloth lying on grass, so the ground under it is slightly uneven. Checks about 4 cm wide in tomato red (#F0371E) and warm cream (#FFF3DC). Soft folds run diagonally from the upper left to the lower right, with one deeper crease off to the left. You can see the weave of the thread, a few breadcrumbs, one faint old tea stain near the lower right. Warm mid-morning sun from the upper left. COMPOSITION: the cloth is turned about 12 degrees so the checks are never square with the frame; the folds are uneven and the middle is calm. EDGE TO EDGE: the cloth fills the whole picture and runs off all four sides, with no hem, no grass showing, no border, no vignette and no watermark. No people, no plates, no food, no text. Natural colour, 50 mm lens, f/8, 2560 x 1600, 16:10.
>
> AVOID: mirrored halves, a centred subject, matching pairs, tidy rows, a one-point straight-on view, a catalogue-perfect look, plastic-looking surfaces, illustration or 3D-render look, HDR glow, faces, invented words, a white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette, watermark, logo, sparkle or text in a corner, a photo of a printed or framed picture.

---

# Batch 7: Cold and clean (photos 28 and 29)

Optional. The site already has a drawn texture here, and the photo replaces it as soon as the file is in place.

**What must match:** cool, crisp light on wet or glossy surfaces.

## 28. `28-condensation-on-purple-glass.jpg`

**Shows:** Condensation on purple glass.

**Where:** main page, the fizz section where the cup fills up.

**Size:** 2560 x 1600, 16:10.

> Macro photograph of heavy condensation on the outside of an ice-cold glass filled with deep grape-purple soda (#5B2A8C). Hundreds of water beads of very different sizes, from pinpricks to fat drops about to run; three or four have slid down and left clear, slightly crooked trails. Each bead bends the light and carries a small bright highlight. Cool soft window light from the upper right, the purple behind out of focus and even in tone. COMPOSITION: large drops cluster at the lower left and upper right, the centre has only fine mist; trails are uneven and none is centred. EDGE TO EDGE: wet glass fills the whole picture and runs off all four sides, with no rim, no edge of the glass, no border, no vignette and no watermark. No people, no straw, no ice cubes, no text. 100 mm macro lens, f/5.6, 2560 x 1600, 16:10.
>
> AVOID: mirrored halves, a centred subject, matching pairs, tidy rows, a one-point straight-on view, a catalogue-perfect look, plastic-looking surfaces, illustration or 3D-render look, HDR glow, faces, invented words, a white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette, watermark, logo, sparkle or text in a corner, a photo of a printed or framed picture.

## 29. `29-blue-glazed-kitchen-tiles.jpg`

**Shows:** Blue glazed kitchen tiles.

**Where:** main page, the round belt section ("round it goes").

**Size:** 2560 x 1600, 16:10.

> Photograph of an old handmade ceramic wall in a busy burger kitchen. Square glazed tiles about 10 cm wide in strong blue (#2367E8), each a slightly different shade, with rippled glaze, tiny pinholes and one or two chipped corners. Off-white grout, a little darker near the bottom. Cool daylight glides across the glaze from the right and breaks into uneven reflections. COMPOSITION: camera turned about 15 degrees to the wall so the grout lines slant gently and the tiles grow slightly towards the left; the brightest reflection sits in the upper right third. EDGE TO EDGE: tiles fill the whole picture and run off all four sides, with no worktop, shelf, border, vignette or watermark. No people, no objects, no text. Natural colour, 35 mm lens, f/8, 2560 x 1600, 16:10.
>
> AVOID: mirrored halves, a centred subject, matching pairs, tidy rows, a one-point straight-on view, a catalogue-perfect look, plastic-looking surfaces, illustration or 3D-render look, HDR glow, faces, invented words, a white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette, watermark, logo, sparkle or text in a corner, a photo of a printed or framed picture.

---

# Batch 8: Hot kitchen surfaces (photos 30 and 31)

Optional. The site already has a drawn texture here, and the photo replaces it as soon as the file is in place.

**What must match:** warm, low light raking across food and steel.

## 30. `30-sesame-bun-close-up.jpg`

**Shows:** Sesame bun, close up.

**Where:** the menu page, top of the page ("eat loud").

**Size:** 2560 x 1600, 16:10.

> Extreme macro photograph of the top of a freshly baked, butter-brushed sesame bun. Glossy golden crust, warm mustard to amber (#FFB71B in the light areas), with fine wrinkles, small baked bubbles and pale sesame seeds scattered unevenly, some half sunk into the crust, a few missing where they fell off. Warm low light raking in from the left, so each seed throws a short soft shadow. COMPOSITION: the crust curves gently away towards the upper right; seeds crowd the lower left and thin out towards the right; nothing sits in the centre. EDGE TO EDGE: crust fills the whole picture and runs off all four sides, with no plate, no background, no edge of the bun, no border, no vignette and no watermark. No people, no hands, no text. 100 mm macro lens, f/11 so most of it is sharp, 2560 x 1600, 16:10.
>
> AVOID: mirrored halves, a centred subject, matching pairs, tidy rows, a one-point straight-on view, a catalogue-perfect look, plastic-looking surfaces, illustration or 3D-render look, HDR glow, faces, invented words, a white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette, watermark, logo, sparkle or text in a corner, a photo of a printed or framed picture.

## 31. `31-seasoned-steel-griddle.jpg`

**Shows:** Seasoned steel griddle.

**Where:** the big honk page, behind the 3D burger.

**Size:** 2560 x 1600, 16:10.

> Photograph of the empty surface of an old flat-top griddle, black-brown seasoned steel after thousands of burgers. Fine scraper scratches in slightly different directions, a thin shine of oil, small beads of fat, a few salt grains, faint darker rings where patties sat. Very dark overall, close to #1B100C, with a warm ember-orange glow from the right that fades out before the left third. COMPOSITION: camera low and turned about 20 degrees; scratches run diagonally; the glow sits off to the right and the oil pools unevenly at the lower left. EDGE TO EDGE: steel fills the whole picture and runs off all four sides, with no rim, no burners, no kitchen behind it, no border, no vignette and no watermark. No people, no food, no tools, no text. 50 mm lens, f/8, 2560 x 1600, 16:10.
>
> AVOID: mirrored halves, a centred subject, matching pairs, tidy rows, a one-point straight-on view, a catalogue-perfect look, plastic-looking surfaces, illustration or 3D-render look, HDR glow, faces, invented words, a white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette, watermark, logo, sparkle or text in a corner, a photo of a printed or framed picture.

---

# Batch 9: Night surfaces (photos 32 and 33)

Optional. The site already has a drawn texture here, and the photo replaces it as soon as the file is in place.

**What must match:** the same night, lit only by neon and the glow of the town.

## 32. `32-wet-asphalt-neon.jpg`

**Shows:** Wet asphalt and neon.

**Where:** the drive-thru page, top of the page ("roll up, roll through").

**Size:** 2560 x 1600, 16:10.

> Photograph of a wet asphalt car park at 2 am, camera about half a metre above the ground and looking down at a steep angle. Rough black stones shining with rain, one shallow puddle, a worn cream-coloured paint line crossing one corner. Blurred reflections of an unseen neon sign in tomato red (#F0371E) and pink (#FF9EC7) smear across the right side; a weaker mustard glow (#FFB71B) touches the lower left. Deep, nearly black shadows elsewhere. COMPOSITION: reflections stay in the right third, the paint line slants across the lower left corner, the middle is dark and quiet. EDGE TO EDGE: asphalt fills the whole picture and runs off all four sides, with no horizon, no cars, no sign, no border, no vignette and no watermark. No people, no readable letters in the reflections. 35 mm lens, f/4, fine natural grain, 2560 x 1600, 16:10.
>
> AVOID: mirrored halves, a centred subject, matching pairs, tidy rows, a one-point straight-on view, a catalogue-perfect look, plastic-looking surfaces, illustration or 3D-render look, HDR glow, faces, invented words, a white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette, watermark, logo, sparkle or text in a corner, a photo of a printed or framed picture.

## 33. `33-night-sky-over-pondbury.jpg`

**Shows:** Night sky over Pondbury.

**Where:** the night shift page, top of the page. The site draws its own big yellow moon at the upper right.

**Size:** 2560 x 1600, 16:10.

> Photograph of a clear night sky over a small country town, seen from the ground looking up. Near-black sky (#0C0807) with a faint plum tint, a loose scatter of small stars, two thin torn clouds lit from below by a weak pink town glow along the bottom edge. COMPOSITION: the clouds drift in from the left at different heights, the stars are denser at the upper left, and the upper right is left empty and dark because a moon is added there later. EDGE TO EDGE: sky fills the whole picture and runs off all four sides, with no roofs, trees, wires, horizon, border, vignette or watermark. No moon, no Milky Way arch, no people, no planes, no text. 24 mm lens, long exposure without star trails, fine natural grain, 2560 x 1600, 16:10.
>
> AVOID: mirrored halves, a centred subject, matching pairs, tidy rows, a one-point straight-on view, a catalogue-perfect look, plastic-looking surfaces, illustration or 3D-render look, HDR glow, faces, invented words, a white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette, watermark, logo, sparkle or text in a corner, a photo of a printed or framed picture.
