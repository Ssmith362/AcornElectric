/**
 * Sales-pitch and scam screening for service requests.
 *
 * The honeypot and time trap in guard.ts stop bots. What reached Eric after
 * launch was different: people (or sales tools driving a real browser) typing
 * vendor pitches and known contractor scams into the form. Those pass every
 * bot check, so this looks at what the message says instead.
 *
 * Nothing is ever dropped here. A flagged request is routed to the review
 * inbox (SPAM_REVIEW_TO) instead of Acorn, with the reasons attached, so a real
 * customer who trips a rule is never lost. With no review inbox set, it still
 * goes to Acorn with "[Likely spam]" in the subject.
 *
 * Scoring: each signal adds points; 3 or more is flagged. One weak signal on
 * its own (a link, an out-of-area address, the word "reviews") never flags.
 */

export type Screen = { flagged: boolean; score: number; reasons: string[] };

const THRESHOLD = 3;

/** ZIPs Acorn serves: Spokane area (99xxx) and the Idaho Panhandle (838xx). */
const inAreaZip = (zip: string) => zip.startsWith("99") || zip.startsWith("838");

const OTHER_STATES = [
  "AL", "AK", "AZ", "AR", "CA", "CO", "DE", "FL", "GA", "HI", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD",
  "MA", "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI",
  "SC", "SD", "TN", "TX", "UT", "VT", "VA", "WV", "WI", "WY", "DC",
];
const OTHER_STATE_NAMES =
  /\b(alabama|alaska|arizona|arkansas|california|colorado|connecticut|delaware|florida|georgia|hawaii|illinois|indiana|iowa|kansas|kentucky|louisiana|maine|maryland|massachusetts|michigan|minnesota|mississippi|missouri|montana|nebraska|nevada|new hampshire|new jersey|new mexico|new york|north carolina|north dakota|ohio|oklahoma|oregon|pennsylvania|rhode island|south carolina|south dakota|tennessee|texas|utah|vermont|virginia|west virginia|wisconsin|wyoming)\b/i;

/** Vendor pitches: estimating, marketing, SEO, web design, "partnerships". */
const PITCH: [RegExp, string][] = [
  [/\b(estimating|estimation|estimators?|take-?offs?|bid-ready|electrical estimates)\b/i, "estimating pitch"],
  [/\b(seo|search ranking|rank(s|ing)? (at|on|#)|citation|schema|backlinks?|google (maps|business profile) ranking)\b/i, "SEO pitch"],
  [/\b(marketing|lead generation|appointment setting|roi)\b/i, "marketing pitch"],
  [/\b(promot(e|es|ion|ing)|recommend your brand|network of (my )?(own )?accounts)\b/i, "promotion pitch"],
  [/\b(built|made|designed) [\w\s]{0,30}(a |new )?(web)?site\b|\b(free|live) (demo|website|site)\b/i, "website pitch"],
  [/\b(partner(ing|ship)? with|collaboration opportunit|limited time offer|outsourc|virtual assistant)\b/i, "partnership pitch"],
];

/** Scripts used in widely reported scams against contractors. */
const SCAM: [RegExp, string][] = [
  [/inspirational photo/i, "known scam script (inspiration photo link)"],
  [/newly built home[\s\S]{0,200}complete electrical|complete electrical[\s\S]{0,200}newly built home/i, "known scam script (new build, complete electrical)"],
];

const LINK = /(https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|io|co|site|ai|app|info)\b)/i;

export function screenInquiry(input: { location: string; message: string; name: string }): Screen {
  const reasons: string[] = [];
  let score = 0;
  const add = (points: number, reason: string) => {
    score += points;
    reasons.push(reason);
  };

  const loc = input.location;
  const zip = loc.match(/\b(\d{5})(?:-\d{4})?\b/)?.[1];
  const stateAbbr = loc.match(/\b([A-Z]{2})\b/g)?.find((s) => OTHER_STATES.includes(s));
  if ((zip && !inAreaZip(zip)) || stateAbbr || OTHER_STATE_NAMES.test(loc)) add(2, "address outside the service area");

  const text = `${input.name}\n${input.message}`;
  if (LINK.test(input.message)) add(2, "link in the message");
  for (const [re, reason] of PITCH) if (re.test(text)) add(2, reason);
  for (const [re, reason] of SCAM) if (re.test(text)) add(3, reason);

  return { flagged: score >= THRESHOLD, score, reasons };
}
