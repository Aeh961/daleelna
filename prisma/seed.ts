import { PrismaClient, Role, ApprovalStatus, RemoteStatus } from "@prisma/client";
import { hash } from "bcryptjs";
import { categories, seedBusinesses, seedEvents, seedJobs, seedResources, tags } from "../data/seed-content";

const prisma = new PrismaClient();

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

async function main() {
  const seedAdminPassword = process.env.SEED_ADMIN_PASSWORD;
  const passwordHash = seedAdminPassword ? await hash(seedAdminPassword, 12) : undefined;
  const admin = await prisma.user.upsert({
    where: { email: "admin@daleelna.org" },
    update: passwordHash ? { passwordHash } : {},
    create: {
      name: "Daleelna Admin",
      email: "admin@daleelna.org",
      passwordHash,
      role: Role.ADMIN
    }
  });

  const categoryRecords = new Map<string, string>();
  for (const name of categories) {
    const category = await prisma.category.upsert({
      where: { slug: slugify(name) },
      update: {},
      create: {
        name,
        slug: slugify(name),
        description: `${name} available to Arab communities across the Pacific Northwest.`
      }
    });
    categoryRecords.set(name, category.id);
  }

  const tagRecords = new Map<string, string>();
  for (const name of tags) {
    const tag = await prisma.tag.upsert({
      where: { slug: slugify(name) },
      update: {},
      create: { name, slug: slugify(name) }
    });
    tagRecords.set(name, tag.id);
  }

  for (const item of seedResources) {
    const { category, tags: itemTags, ...data } = item;
    await prisma.resource.upsert({
      where: { slug: item.slug },
      update: {},
      create: {
        ...data,
        status: ApprovalStatus.APPROVED,
        submittedById: admin.id,
        categoryId: categoryRecords.get(category)!,
        tags: { connect: itemTags.map((name) => ({ id: tagRecords.get(name)! })) }
      }
    });
  }

  for (const item of seedBusinesses) {
    const { category, tags: itemTags, ...data } = item;
    await prisma.business.upsert({
      where: { slug: item.slug },
      update: {},
      create: {
        ...data,
        status: ApprovalStatus.APPROVED,
        submittedById: admin.id,
        categoryId: categoryRecords.get(category)!,
        tags: { connect: itemTags.map((name) => ({ id: tagRecords.get(name)! })) }
      }
    });
  }

  for (const item of seedEvents) {
    const { category, tags: itemTags, ...data } = item;
    await prisma.event.upsert({
      where: { slug: item.slug },
      update: {},
      create: {
        ...data,
        startsAt: new Date(item.startsAt),
        status: ApprovalStatus.APPROVED,
        submittedById: admin.id,
        categoryId: categoryRecords.get(category)!,
        tags: { connect: itemTags.map((name) => ({ id: tagRecords.get(name)! })) }
      }
    });
  }

  for (const item of seedJobs) {
    const { tags: itemTags, ...data } = item;
    await prisma.jobPosting.upsert({
      where: { slug: item.slug },
      update: {},
      create: {
        ...data,
        remoteStatus: item.remoteStatus as RemoteStatus,
        status: ApprovalStatus.APPROVED,
        submittedById: admin.id,
        categoryId: categoryRecords.get("Job Postings")!,
        tags: { connect: itemTags.map((name) => ({ id: tagRecords.get(name)! })) }
      }
    });
  }

  console.log("Seeded Daleelna sample data.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
