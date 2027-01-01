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
    subject: "Gas suppression cylinders and panel",
    author: "MTA Capital Construction Mega Projects",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Downloading_software_on_to_the_Fire_Control_Panel_of_a_sub-station_located_in_Queens._(CS179,_01-22-2019)_(46906375001).jpg",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
  },
  {
    subject: "Fire pump room",
    author: "Kgbo",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Fire_Pump_Room,_Brisbane,_2021.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  {
    subject: "Smoke detectors and alarm panels",
    author: "Shelly groisman",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Addressable_control_panel-_7000_series.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  {
    subject: "Fire extinguisher",
    author: "Vinu Thomas",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:A_fire_extinguisher_in_Bangalore_in_2011.jpg",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
  },
  {
    subject: "Fire extinguisher and notices",
    author: "KRoock74",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Fire_extinguisher_with_ID_sign,_call_point_and_fire_action_sign.JPG",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
  },
  {
    subject: "Used fire extinguishers",
    author: "Rama",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Extinguishers_with_cubs_IMG_4847.JPG",
    license: "CC BY-SA 2.0 FR",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/fr/deed.en",
  },
  {
    subject: "Metro station hose reel",
    author: "Arild Vågen",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Fire_hose_cabinets_in_Solna_strand_Metro_station_August_2019_01.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
];
