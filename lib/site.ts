export const SITE = {
  name: "Cumberland Acre",
  legalName: "Cumberland Acre, LLC",
  addressLine: "3225 McLeod Drive, Suite 100, Las Vegas, NV 89121",
  phoneDisplay: "(629) 284-4473",
  phoneHref: "tel:+16292844473",
  email: "hello@cumberlandacre.com",
  helpEmail: "loren@cumberlandacre.com",
  from: "Cumberland Acre <cumberland-acre@notifications.hometeamtechnology.com>",
  url: "https://cumberlandacre.com",
  region: "Middle Tennessee",
} as const;

export const PROPERTY_TYPES = [
  "House",
  "Vacant land",
  "House + acreage",
  "Not sure",
] as const;

export const TIMELINES = [
  "As soon as possible",
  "Next few months",
  "Sometime this year",
  "Only want a number",
] as const;

export const SOURCES = [
  "Postcard in the mail",
  "Word of mouth",
  "Saw one of your projects",
  "Found you online",
] as const;
