/**
 * Every photo on the site, with its true pixel size so the browser reserves the right space
 * (no layout shift). Files live in /public/images/gallery.
 *
 * `illustrative: true`  = AI-generated picture (shown with an "Illustrative" tag on the site).
 * no `illustrative`     = a real photo supplied by the business.
 *
 * TO REPLACE A PICTURE: put your file in /public/images/gallery with the SAME name (or change `src`
 * below) and update width/height to the real pixel size.
 */
export type SiteImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  illustrative?: boolean;
};

const d = "/images/gallery/";

export const IMAGES = {
  // ---- Illustrations, one per service heading (1200 x 1200) ----
  fibreCastPlaster: {
    src: `${d}fibre-cast-plaster-at-home.webp`, width: 1200, height: 1200, illustrative: true,
    alt: "Home care professional applying a blue fibre cast plaster to a patient's leg in a living room",
    caption: "Fibre cast plaster applied at home.",
  },
  fractureCare: {
    src: `${d}fracture-care-xray-review.webp`, width: 1200, height: 1200, illustrative: true,
    alt: "Doctor and patient reviewing a fracture X-ray together at home",
    caption: "Fracture X-ray review at home.",
  },
  hairline: {
    src: `${d}hairline-fracture-xray-review.webp`, width: 1200, height: 1200, illustrative: true,
    alt: "Doctor examining an X-ray of a lower leg bone for a hairline fracture",
    caption: "Hairline fracture X-ray review.",
  },
  linear: {
    src: `${d}linear-fracture-xray-review.webp`, width: 1200, height: 1200, illustrative: true,
    alt: "Ankle and foot X-ray used to explain a linear fracture",
    caption: "Linear fracture X-ray review.",
  },
  slab: {
    src: `${d}slab-cast-for-swelling.webp`, width: 1200, height: 1200, illustrative: true,
    alt: "Padded white slab cast and bandage on a lower leg, leaving room for swelling",
    caption: "Slab cast for a swollen injury.",
  },
  softTissue: {
    src: `${d}soft-tissue-injury-support.webp`, width: 1200, height: 1200, illustrative: true,
    alt: "Ankle wrapped in a supportive elastic bandage resting on a pillow",
    caption: "Support bandage for a soft tissue injury.",
  },
  handWrist: {
    src: `${d}hand-wrist-fracture-cast.webp`, width: 1200, height: 1200, illustrative: true,
    alt: "Blue fibre cast on a forearm and wrist with the thumb and fingers free",
    caption: "Hand and wrist fracture cast.",
  },
  elbowArm: {
    src: `${d}elbow-arm-fracture-cast.webp`, width: 1200, height: 1200, illustrative: true,
    alt: "Blue fibre cast on an arm bent at the elbow",
    caption: "Elbow and arm fracture cast.",
  },
  ankleFoot: {
    src: `${d}ankle-foot-fracture-cast.webp`, width: 1200, height: 1200, illustrative: true,
    alt: "Home care professional fitting a blue below-knee fibre cast on a patient's foot and ankle",
    caption: "Ankle and foot fracture cast.",
  },
  kneeLeg: {
    src: `${d}knee-leg-injury-support.webp`, width: 1200, height: 1200, illustrative: true,
    alt: "Home care professional adjusting a knee brace on a seated patient",
    caption: "Knee and leg injury support.",
  },
  physio: {
    src: `${d}physiotherapy-at-home.webp`, width: 1200, height: 1200, illustrative: true,
    alt: "Physiotherapist guiding a patient through a leg exercise at home",
    caption: "Physiotherapy at home.",
  },
  followup: {
    src: `${d}ortho-home-service-followup.webp`, width: 1200, height: 1200, illustrative: true,
    alt: "Ortho home service professional explaining recovery to a patient and his family at home",
    caption: "Ortho home service and follow-up.",
  },

  // ---- Real photos supplied by the business ----
  realCastHome: {
    src: `${d}real-blue-cast-home-setting.webp`, width: 1253, height: 570,
    alt: "Patient resting at home with a blue fibre cast on the leg",
    caption: "Blue fibre cast, resting at home.",
  },
  realCastFoot: {
    src: `${d}real-blue-fibre-cast-foot.webp`, width: 1000, height: 813,
    alt: "Blue fibre cast on a foot and ankle with the toes left free",
    caption: "Blue fibre cast on foot and ankle.",
  },
  realCastLeg: {
    src: `${d}real-blue-leg-cast.webp`, width: 1000, height: 2198,
    alt: "Blue fibre cast on a lower leg, photographed on a sofa at home",
    caption: "Below-knee blue fibre cast at home.",
  },
  realCutting: {
    src: `${d}real-fibre-cast-application.webp`, width: 1000, height: 1774,
    alt: "Fibre cast being cut with a cast saw on a patient's lower leg",
    caption: "Fibre cast plaster cutting.",
  },
  realPurple: {
    src: `${d}real-purple-leg-cast.webp`, width: 1000, height: 1540,
    alt: "Purple fibre cast covering a full leg from foot to thigh",
    caption: "Full-leg fibre cast.",
  },
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof IMAGES;

/** Home page gallery. */
export const HOME_GALLERY: ImageKey[] = [
  "realCastFoot", "realCutting", "fibreCastPlaster", "realCastLeg", "handWrist", "realPurple",
];

/** Full gallery page. */
export const FULL_GALLERY: ImageKey[] = [
  "realCastFoot", "realCutting", "realCastLeg", "realPurple", "realCastHome",
  "fibreCastPlaster", "fractureCare", "hairline", "linear", "slab", "softTissue",
  "handWrist", "elbowArm", "ankleFoot", "kneeLeg", "physio", "followup",
];

export const ILLUSTRATIVE_NOTE =
  "Pictures marked “Illustrative” are AI-generated to show the kind of care described and are not photos of actual patients or X-rays.";
