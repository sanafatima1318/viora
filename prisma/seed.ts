import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  // Create default admin user
  const admin = await prisma.user.upsert({
    where: { email: 'admin@viorainteriors.com' },
    update: {},
    create: {
      email: 'admin@viorainteriors.com',
      password: 'password', // Note: In production, hash this!
      name: 'Aleena Ibtesam',
    },
  })

  // Create sample projects
  const p1 = await prisma.project.upsert({
    where: { slug: 'luxury-penthouse' },
    update: {},
    create: {
      title: 'Luxury Penthouse',
      slug: 'luxury-penthouse',
      description: 'A contemporary luxury penthouse with panoramic city views, featuring bespoke furniture and imported marble finishes.',
      imageUrl: '/projects/p1.jpg',
      gallery: JSON.stringify(['/projects/p1.jpg', '/projects/p1-2.jpg']),
      category: 'Residential',
      location: 'Dubai',
      year: 2023,
      featured: true,
    },
  })

  // Create sample testimonial
  const t1 = await prisma.testimonial.create({
    data: {
      name: 'Sarah M.',
      role: 'Homeowner',
      content: 'Viora Interiors transformed our house into a masterpiece. Aleena\'s attention to detail and exquisite taste are unmatched.',
      rating: 5,
    },
  })

  console.log({ admin, p1, t1 })
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
