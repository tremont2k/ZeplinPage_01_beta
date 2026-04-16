import { PrismaClient } from '@prisma/client';
import { sourceMetadata } from '@/lib/config/sources';

const prisma = new PrismaClient();

async function main() {
  for (const source of sourceMetadata) {
    await prisma.source.upsert({
      where: { slug: source.slug },
      update: {
        name: source.name,
        siteUrl: source.siteUrl,
        rssUrl: source.rssUrl,
        country: source.country,
        leaningLabel: source.leaningLabel,
        reliabilityScore: source.reliabilityScore,
        enabled: source.enabled,
      },
      create: {
        slug: source.slug,
        name: source.name,
        siteUrl: source.siteUrl,
        rssUrl: source.rssUrl,
        country: source.country,
        leaningLabel: source.leaningLabel,
        reliabilityScore: source.reliabilityScore,
        enabled: source.enabled,
      },
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
