import { findService, type ServiceId } from "./services";

export type StartingPoint = {
  readonly situation: string;
  readonly advice: string;
  readonly serviceId: ServiceId;
};

const allStartingPoints: readonly StartingPoint[] = [
  {
    situation: "New building or fit-out",
    advice: "Send the MEP drawings and BOQ together, so that we can plan every route before the ceilings close.",
    serviceId: "mep",
  },
  {
    situation: "Hydrants or sprinklers",
    advice: "Send the approved fire fighting drawings and tell us who handles testing and approvals.",
    serviceId: "fire-fighting",
  },
  {
    situation: "Server or electrical room",
    advice: "Ask about gas suppression, which protects the room without water.",
    serviceId: "fire-suppression",
  },
  {
    situation: "Extinguishers used or due",
    advice: "Tell us how many you have, their type and the last refill dates.",
    serviceId: "fire-extinguisher-refilling",
  },
  {
    situation: "Systems already installed",
    advice: "Share the last service report. An AMC puts inspection and testing on a schedule.",
    serviceId: "annual-maintenance",
  },
  {
    situation: "Cooling or ventilation",
    advice: "Share the HVAC layout or the tonnage, with the built-up area and number of floors.",
    serviceId: "hvac",
  },
];

/** A starting point disappears together with the service it leads to. */
export const startingPoints: readonly StartingPoint[] = allStartingPoints.filter(({ serviceId }) => findService(serviceId));
