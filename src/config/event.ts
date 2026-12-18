export type EventConfig = {
  name: string;
  tagline: string;
  dateLabel?: string;
  locationLabel?: string;
  registrationHref?: string;
  calendarHref?: string;
};

// TODO: Confirm event dates, location, registration URL, and calendar URL with the Events team before publishing.
export const eventConfig: EventConfig = {
  name: "GSX Innovation Summit 2027",
  tagline: "Ideas in motion. Meet the people shaping what comes next.",
};
