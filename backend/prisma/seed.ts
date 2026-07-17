import { PrismaClient, SectionKey } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const email = "admin@portfolio.com";
  const password = "admin123";
  const hashedPassword = await bcrypt.hash(password, 12);

  await prisma.user.upsert({
    where: { email },
    update: {},
    create: { email, hashedPassword },
  });

  const sections: { sectionKey: SectionKey; isVisible: boolean; order: number }[] = [
    { sectionKey: "HERO", isVisible: true, order: 0 },
    { sectionKey: "ABOUT", isVisible: true, order: 1 },
    { sectionKey: "SKILLS", isVisible: true, order: 2 },
    { sectionKey: "TECH_ARSENAL", isVisible: true, order: 3 },
    { sectionKey: "EDUCATION", isVisible: true, order: 4 },
    { sectionKey: "EXPERIENCE", isVisible: true, order: 5 },
    { sectionKey: "PROJECTS", isVisible: true, order: 6 },
    { sectionKey: "SERVICES", isVisible: true, order: 7 },
    { sectionKey: "TESTIMONIALS", isVisible: true, order: 8 },
    { sectionKey: "BLOG", isVisible: true, order: 9 },
    { sectionKey: "CONTACT", isVisible: true, order: 10 },
    { sectionKey: "FOOTER", isVisible: true, order: 11 },
  ];

  for (const section of sections) {
    await prisma.sectionConfig.upsert({
      where: { sectionKey: section.sectionKey },
      update: { order: section.order },
      create: section,
    });
  }

  console.log("Seed complete — admin user and section configs created.");
  console.log(`  Email: ${email}`);
  console.log(`  Password: ${password}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
