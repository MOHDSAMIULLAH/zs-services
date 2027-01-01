import { findService, type ServiceId } from "./services";

export type StartingPoint = {
  readonly situation: string;
  readonly advice: string;
  readonly serviceId: ServiceId;
};

const allStartingPoints: readonly StartingPoint[] = [
  {
    situation: "New building or fit-out",
    advice: "Send the fire fighting drawings first. That pipework usually sets the ceiling levels for everyone else.",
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
];

/** A starting point disappears together with the service it leads to. */
export const startingPoints: readonly StartingPoint[] = allStartingPoints.filter(({ serviceId }) => findService(serviceId));
