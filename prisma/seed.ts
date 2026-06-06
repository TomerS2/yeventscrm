import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const defaultVendorTypes = [
  { name: "קייטרינג", color: "bg-orange-100 text-orange-700", order: 1 },
  { name: "צילום", color: "bg-purple-100 text-purple-700", order: 2 },
  { name: "וידאו", color: "bg-indigo-100 text-indigo-700", order: 3 },
  { name: "פרחים", color: "bg-pink-100 text-pink-700", order: 4 },
  { name: "די ג'יי", color: "bg-blue-100 text-blue-700", order: 5 },
  { name: "להקה חיה", color: "bg-cyan-100 text-cyan-700", order: 6 },
  { name: "אולם", color: "bg-green-100 text-green-700", order: 7 },
  { name: "שיער ואיפור", color: "bg-rose-100 text-rose-700", order: 8 },
  { name: "עוגה", color: "bg-yellow-100 text-yellow-700", order: 9 },
  { name: "הסעות", color: "bg-gray-100 text-gray-700", order: 10 },
  { name: "תאורה", color: "bg-amber-100 text-amber-700", order: 11 },
  { name: "עיצוב", color: "bg-teal-100 text-teal-700", order: 12 },
  { name: "עורך טקס", color: "bg-slate-100 text-slate-700", order: 13 },
  { name: "אחר", color: "bg-gray-100 text-gray-600", order: 99 },
];

async function main() {
  console.log("מזריע סוגי ספקים...");
  for (const vt of defaultVendorTypes) {
    await prisma.vendorType.upsert({
      where: { name: vt.name },
      update: {},
      create: vt,
    });
  }
  console.log("✓ סוגי ספקים נוצרו בהצלחה");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
