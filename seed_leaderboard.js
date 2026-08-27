const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const users = [
    {
      email: 'alex.chen@example.com',
      username: 'alexc_dev',
      name: 'Alex Chen',
      bio: 'Senior Backend Engineer',
      debuggingScore: 890,
      frontendScore: 450,
      backendScore: 920,
      securityScore: 600,
      devopsScore: 780,
      communicationScore: 500,
      architectureScore: 850,
      streakCurrent: 14,
      streakLongest: 42,
      rankTotalPoints: 14500,
      role: 'USER',
    },
    {
      email: 'sara.jenkins@example.com',
      username: 'sara_codes',
      name: 'Sara Jenkins',
      bio: 'Fullstack Developer',
      debuggingScore: 760,
      frontendScore: 880,
      backendScore: 710,
      securityScore: 540,
      devopsScore: 620,
      communicationScore: 700,
      architectureScore: 650,
      streakCurrent: 5,
      streakLongest: 18,
      rankTotalPoints: 11200,
      role: 'USER',
    },
    {
      email: 'david.kim@example.com',
      username: 'dkim_algo',
      name: 'David Kim',
      bio: 'Algorithmic Trader & Developer',
      debuggingScore: 950,
      frontendScore: 300,
      backendScore: 880,
      securityScore: 720,
      devopsScore: 680,
      communicationScore: 400,
      architectureScore: 910,
      streakCurrent: 28,
      streakLongest: 56,
      rankTotalPoints: 16800,
      role: 'USER',
    },
    {
      email: 'elena.rodriguez@example.com',
      username: 'elena_sec',
      name: 'Elena Rodriguez',
      bio: 'Security Researcher',
      debuggingScore: 820,
      frontendScore: 400,
      backendScore: 790,
      securityScore: 980,
      devopsScore: 850,
      communicationScore: 600,
      architectureScore: 770,
      streakCurrent: 2,
      streakLongest: 12,
      rankTotalPoints: 13400,
      role: 'USER',
    },
    {
      email: 'marcus.johnson@example.com',
      username: 'marcus_j',
      name: 'Marcus Johnson',
      bio: 'Cloud Architect',
      debuggingScore: 710,
      frontendScore: 500,
      backendScore: 820,
      securityScore: 750,
      devopsScore: 930,
      communicationScore: 650,
      architectureScore: 890,
      streakCurrent: 8,
      streakLongest: 22,
      rankTotalPoints: 12100,
      role: 'USER',
    },
    {
      email: 'chloe.wong@example.com',
      username: 'chloe_ui',
      name: 'Chloe Wong',
      bio: 'Frontend Specialist',
      debuggingScore: 680,
      frontendScore: 960,
      backendScore: 450,
      securityScore: 510,
      devopsScore: 420,
      communicationScore: 800,
      architectureScore: 580,
      streakCurrent: 11,
      streakLongest: 31,
      rankTotalPoints: 9800,
      role: 'USER',
    }
  ];

  for (const u of users) {
    await prisma.user.upsert({
      where: { email: u.email },
      update: u,
      create: u,
    });
  }
  
  console.log("Seeded 6 fake users to the leaderboard!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
