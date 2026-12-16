// Map geometry shared by the 3D scene and the on-site map.
// The street layout is a hand-drawn schematic built from approximate coordinates,
// not survey data. It is close enough to find your way, not to measure by.

export const ORIGIN = { lat: 1.2822, lng: 103.8460 };
const KX = 111320 * Math.cos(ORIGIN.lat * Math.PI / 180);
const KZ = 110574;

export function toXZ(lat, lng) {
  return { x: (lng - ORIGIN.lng) * KX, z: -(lat - ORIGIN.lat) * KZ };
}
export function fromXZ(x, z) {
  return { lat: ORIGIN.lat - z / KZ, lng: ORIGIN.lng + x / KX };
}
// Distance in metres between two {lat,lng} points (good enough at this scale)
export function distM(a, b) {
  const dx = (b.lng - a.lng) * KX, dz = (b.lat - a.lat) * KZ;
  return Math.hypot(dx, dz);
}
// Compass bearing from a to b, degrees clockwise from north
export function bearing(a, b) {
  const dx = (b.lng - a.lng) * KX, dn = (b.lat - a.lat) * KZ;
  return (Math.atan2(dx, dn) * 180 / Math.PI + 360) % 360;
}
const DIRS = [['北', 'N'], ['东北', 'NE'], ['东', 'E'], ['东南', 'SE'], ['南', 'S'], ['西南', 'SW'], ['西', 'W'], ['西北', 'NW']];
export function dirName(deg) { return DIRS[Math.round(deg / 45) % 8]; }

export const BOUNDS = { latMin: 1.2786, latMax: 1.2856, lngMin: 103.8413, lngMax: 103.8507 };

const SBR = lat => 103.8455 + 0.6 * (lat - 1.2827);
const NBR = lat => 103.8430 + 0.6 * (lat - 1.2829);
const TRG = lat => 103.8441 + 0.3 * (lat - 1.2823);
const TA = lat => 103.8471 + 0.605 * (lat - 1.2800);
export const shorelineLng = lat => TA(lat) + 0.00012;
export const reclaimedFromLng = lat => TA(lat) + 0.00028;

const P = (lat, lng) => [lat, lng];

// kind: road (traffic), ped (pedestrian street), lane. lots: line with shophouses.
export const STREETS = [
  { en: 'South Bridge Rd', kind: 'road', w: 16, lots: true, pts: [P(1.2798, SBR(1.2798)), P(1.2848, SBR(1.2848))] },
  { en: 'New Bridge Rd', kind: 'road', w: 16, lots: true, pts: [P(1.2812, NBR(1.2812)), P(1.2852, NBR(1.2852))] },
  { en: 'Eu Tong Sen St', kind: 'road', w: 14, pts: [P(1.2808, NBR(1.2808) - 0.0006), P(1.2852, NBR(1.2852) - 0.0006)] },
  { en: 'Trengganu St', kind: 'ped', w: 7, lots: true, pts: [P(1.2817, TRG(1.2817)), P(1.2836, TRG(1.2836))] },
  { en: 'Pagoda St', kind: 'ped', w: 7, lots: true, pts: [P(1.2829, SBR(1.2829)), P(1.28345, TRG(1.28345)), P(1.28375, NBR(1.28375))] },
  { en: 'Temple St', kind: 'ped', w: 7, lots: true, pts: [P(1.2824, SBR(1.2824)), P(1.28275, TRG(1.28275)), P(1.2830, NBR(1.2830))] },
  { en: 'Smith St', kind: 'ped', w: 7, lots: true, pts: [P(1.2820, SBR(1.2820)), P(1.2823, TRG(1.2823)), P(1.28285, NBR(1.28285))] },
  { en: 'Sago St', kind: 'ped', w: 7, lots: true, pts: [P(1.28175, SBR(1.28175)), P(1.2819, TRG(1.2819)), P(1.2821, 103.8435)] },
  { en: 'Sago Lane', kind: 'lane', w: 5, pts: [P(1.28140, 103.84395), P(1.28165, 103.84345)] },
  { en: 'Mosque St', kind: 'road', w: 8, lots: true, pts: [P(1.2834, SBR(1.2834)), P(1.2843, NBR(1.2843))] },
  { en: 'Mohamed Ali Ln', kind: 'lane', w: 4, pts: [P(1.28265, SBR(1.28265)), P(1.2826, 103.8463)] },
  { en: 'Maxwell Rd', kind: 'road', w: 14, pts: [P(1.28005, 103.8440), P(1.27935, 103.8466), P(1.2789, 103.8481)] },
  { en: 'Cross St', kind: 'road', w: 20, pts: [P(1.2846, SBR(1.2846)), P(1.2840, TA(1.2840)), P(1.2838, 103.8506)] },
  { en: 'Amoy St', kind: 'road', w: 9, lots: true, pts: [P(1.2797, TA(1.2797) - 0.00065), P(1.2835, TA(1.2835) - 0.00065)] },
  { en: 'Telok Ayer St', kind: 'road', w: 10, lots: true, pts: [P(1.2795, TA(1.2795)), P(1.2840, TA(1.2840))] },
  { en: 'Phillip St', kind: 'road', w: 8, pts: [P(1.2841, 103.84975), P(1.2852, 103.8496)] },
  { en: 'Cecil St', kind: 'road', w: 12, reclaimed: true, pts: [P(1.2790, TA(1.2790) + 0.0007), P(1.2838, TA(1.2838) + 0.0007)] },
  { en: 'Robinson Rd', kind: 'road', w: 14, reclaimed: true, pts: [P(1.2788, TA(1.2788) + 0.0013), P(1.2834, TA(1.2834) + 0.0013)] }
];

// Approximate 1820s shoreline (east edge of Telok Ayer Street), for the history layer only.
export function shoreline() {
  const pts = [];
  for (let lat = BOUNDS.latMin; lat <= 1.2838; lat += 0.0004) pts.push([lat, shorelineLng(lat)]);
  pts.push([1.2843, 103.84985], [1.2848, 103.8501], [BOUNDS.latMax, 103.8503]);
  return pts;
}
