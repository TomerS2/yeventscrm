export const EVENT_STATUS_LABELS: Record<string, string> = {
  INQUIRY: "פנייה",
  PROPOSAL_SENT: "הצעה נשלחה",
  CONFIRMED: "מאושר",
  IN_PROGRESS: "בתהליך",
  COMPLETED: "הושלם",
  CANCELLED: "בוטל",
};

export const EVENT_STATUS_COLORS: Record<string, string> = {
  INQUIRY: "bg-gray-100 text-gray-700",
  PROPOSAL_SENT: "bg-blue-100 text-blue-700",
  CONFIRMED: "bg-green-100 text-green-700",
  IN_PROGRESS: "bg-yellow-100 text-yellow-700",
  COMPLETED: "bg-purple-100 text-purple-700",
  CANCELLED: "bg-red-100 text-red-700",
};

export const EVENT_TYPE_LABELS: Record<string, string> = {
  WEDDING: "חתונה",
  CORPORATE: "ארגוני",
  BIRTHDAY: "יום הולדת",
  BAR_MITZVAH: "בר מצווה",
  BAT_MITZVAH: "בת מצווה",
  ANNIVERSARY: "יום שנה",
  GRADUATION: "סיום לימודים",
  OTHER: "אחר",
};

export const VENDOR_CATEGORY_LABELS: Record<string, string> = {
  CATERING: "קייטרינג",
  PHOTOGRAPHY: "צילום",
  VIDEOGRAPHY: "וידאו",
  FLORIST: "פרחים",
  DJ: "די ג'יי",
  LIVE_BAND: "להקה חיה",
  VENUE: "אולם",
  HAIR_MAKEUP: "שיער ואיפור",
  CAKE: "עוגה",
  TRANSPORTATION: "הסעות",
  LIGHTING: "תאורה",
  DECOR: "עיצוב",
  OFFICIANT: "עורך טקס",
  OTHER: "אחר",
};

export const TASK_STATUS_COLORS: Record<string, string> = {
  TODO: "bg-gray-100 text-gray-700",
  IN_PROGRESS: "bg-blue-100 text-blue-700",
  DONE: "bg-green-100 text-green-700",
  CANCELLED: "bg-red-100 text-red-700",
};

export const TASK_STATUS_LABELS: Record<string, string> = {
  TODO: "לביצוע",
  IN_PROGRESS: "בתהליך",
  DONE: "הושלם",
  CANCELLED: "בוטל",
};

export const PRIORITY_COLORS: Record<string, string> = {
  LOW: "bg-gray-100 text-gray-600",
  MEDIUM: "bg-blue-100 text-blue-700",
  HIGH: "bg-orange-100 text-orange-700",
  URGENT: "bg-red-100 text-red-700",
};

export const PRIORITY_LABELS: Record<string, string> = {
  LOW: "נמוכה",
  MEDIUM: "בינונית",
  HIGH: "גבוהה",
  URGENT: "דחוף",
};

export const VENDOR_STATUS_COLORS: Record<string, string> = {
  PENDING: "bg-gray-100 text-gray-700",
  CONTACTED: "bg-blue-100 text-blue-700",
  BOOKED: "bg-yellow-100 text-yellow-700",
  CONFIRMED: "bg-green-100 text-green-700",
  CANCELLED: "bg-red-100 text-red-700",
};

export const VENDOR_STATUS_LABELS: Record<string, string> = {
  PENDING: "ממתין",
  CONTACTED: "נוצר קשר",
  BOOKED: "הוזמן",
  CONFIRMED: "מאושר",
  CANCELLED: "בוטל",
};
