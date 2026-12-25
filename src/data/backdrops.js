// Real photos that can take over from a baked texture. Drop a file whose name starts with the number into
// public/backdrops (for example 1-lawn.jpg) and the next build uses it; without one the texture stays.
// number: [css selector, veil laid over the photo so the words stay readable]
export const BACKDROPS = {
  1: ['.rcpt-st', 'rgba(8,40,20,.18)'],
  2: ['.ord', 'rgba(255,243,220,.62)'],
  3: ['.pour.live .pour-st', 'rgba(60,20,100,.3)'],
  4: ['.belt-st', 'rgba(20,60,160,.3)'],
  5: ['.mn-hero', 'rgba(255,183,27,.2)'],
  6: ['.bh-st', 'rgba(20,10,6,.45)'],
  7: ['.dt', 'rgba(12,8,7,.42)'],
  8: ['.ns-h', 'rgba(12,8,7,.3)'],
};
