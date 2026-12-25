// The photo slots. Each number is one file (public/images/img-NN.jpg) used in exactly one place.
// The numbers have gaps because 26 of the first 50 slots were dropped. The rest kept their names, so the prompts still match.
// number: [width, height, where, what the photo should show]
export const IMAGES = {
  14: [1500, 1000, 'home, tunnel', 'Drive-thru lane at 2 am, wet tarmac'],
  15: [1500, 1000, 'home, tunnel', 'Cook seen from behind, passing a bag out of the window'],
  16: [1500, 1000, 'home, tunnel', 'Neon goose sign, half lit'],
  17: [1500, 1000, 'home, tunnel', 'Taxi roof light beside the order speaker'],
  18: [1500, 1000, 'home, tunnel', 'Steam rolling off the grill hood'],
  19: [1500, 1000, 'home, tunnel', 'Two friends eating on a car bonnet, backs to camera'],
  20: [1200, 900, 'home, map', 'The Pondbury drive-thru from across the road'],
  21: [1200, 900, 'home, map', 'Saltmarsh Pier kiosk with gulls'],
  22: [1200, 900, 'home, map', 'Tallow Hill rooftop lane at dusk'],
  24: [1000, 1250, 'story', 'A goose standing in front of a hatchback'],
  26: [1800, 1000, 'menu', 'The whole menu laid out from above, messy'],
  27: [1000, 1250, 'the big honk', 'Cross-section of the burger, cut in half'],
  29: [1200, 1500, 'fizz lab', 'Fizz pouring over ice, macro'],
  30: [1600, 1000, 'kitchen', 'The line at full speed, motion blur on the hands'],
  33: [1600, 1000, 'flock', 'The night crew on the back step, seen from behind'],
  35: [1600, 1000, 'drive-thru', 'A car at the speaker post, tail lights on'],
  37: [1600, 1000, 'parties', 'The honk truck lit up in a field'],
  39: [1200, 1500, 'gallery', 'Fries standing on end, hard shadow'],
  40: [1500, 1000, 'gallery', 'Parking lot from above, one red car'],
  41: [1000, 1000, 'gallery', 'Pickle slice held up to the light'],
  43: [1500, 1000, 'gallery', 'Row of shakes, one missing'],
  47: [1600, 1000, 'locations', 'The motorway sign at night'],
  49: [1000, 1250, 'journal', 'Hand painting the goose sign'],
  50: [1800, 1000, 'the night shift', 'The Pondbury window at 3 am, light on the road'],
};

// The footer picture, on every page. It is an extra on top of the slots above: [file, width, height, what it shows].
// Only the far bank is needed. The water below it is made by the site, by reflecting this picture.
export const FOOTER_IMAGE = ['footer-pond.jpg', 2400, 1000, 'The Pondbury drive-thru lit up at dusk on the far bank of a pond'];
