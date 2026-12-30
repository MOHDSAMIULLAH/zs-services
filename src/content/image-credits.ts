export type ImageCredit = {
  readonly subject: string;
  readonly author: string;
  readonly sourceUrl: string;
  readonly license: string;
  readonly licenseUrl: string;
};

/** Photographs whose licence requires a visible credit. Remove an entry when its photograph is replaced. */
export const imageCredits: readonly ImageCredit[] = [
  {
    subject: "Metro platform",
    author: "Celestinesucess",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Delhi_Metro_Station_(P1140767).jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  {
    subject: "Metro track",
    author: "Shashankduhan",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Delhi_Metro_2.jpg",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
  },
  {
    subject: "Fire pump room",
    author: "Kgbo",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Fire_Pump_Room,_Brisbane,_2021.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
];
