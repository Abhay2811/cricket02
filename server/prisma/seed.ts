import { PrismaClient, UserRole, TeamRole } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Clean existing data
  await prisma.transaction.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.fundRecord.deleteMany();
  await prisma.expense.deleteMany();
  await prisma.matchPlayerStat.deleteMany();
  await prisma.match.deleteMany();
  await prisma.player.deleteMany();
  await prisma.teamMember.deleteMany();
  await prisma.team.deleteMany();
  await prisma.user.deleteMany();

  const hashedPassword = await bcrypt.hash('password123', 12);

  // Create Super Admin
  const superAdmin = await prisma.user.create({
    data: {
      name: 'Super Admin',
      email: 'admin@cricketmanager.com',
      password: hashedPassword,
      role: UserRole.SUPER_ADMIN,
      isEmailVerified: true,
      phone: '+911234567890',
    },
  });

  // Create Team Owner
  const owner = await prisma.user.create({
    data: {
      name: 'Rohit Sharma',
      email: 'rohit@example.com',
      password: hashedPassword,
      role: UserRole.TEAM_OWNER,
      isEmailVerified: true,
      phone: '+919876543210',
    },
  });

  // Create Team
  const team = await prisma.team.create({
    data: {
      name: 'Mumbai Strikers',
      description: 'A passionate local cricket team from Mumbai',
      homeGround: 'Shivaji Park',
      city: 'Mumbai',
      state: 'Maharashtra',
      contactNumber: '+919876543210',
      ownerId: owner.id,
    },
  });

  // Add Owner as Team Member
  await prisma.teamMember.create({
    data: {
      userId: owner.id,
      teamId: team.id,
      role: TeamRole.OWNER,
    },
  });

  // Create Captain
  const captain = await prisma.user.create({
    data: {
      name: 'Virat Kohli',
      email: 'virat@example.com',
      password: hashedPassword,
      role: UserRole.CAPTAIN,
      isEmailVerified: true,
      phone: '+919876543211',
    },
  });

  await prisma.teamMember.create({
    data: {
      userId: captain.id,
      teamId: team.id,
      role: TeamRole.CAPTAIN,
    },
  });

  await prisma.team.update({
    where: { id: team.id },
    data: { captainId: captain.id },
  });

  // Create Team Admin
  const teamAdmin = await prisma.user.create({
    data: {
      name: 'MS Dhoni',
      email: 'dhoni@example.com',
      password: hashedPassword,
      role: UserRole.TEAM_ADMIN,
      isEmailVerified: true,
      phone: '+919876543212',
    },
  });

  await prisma.teamMember.create({
    data: {
      userId: teamAdmin.id,
      teamId: team.id,
      role: TeamRole.ADMIN,
    },
  });

  // Create Players
  const playerData = [
    { name: 'Rahul Dravid', role: 'Batsman', battingStyle: 'Right-handed', jerseyNumber: 1 },
    { name: 'Sachin Tendulkar', role: 'Batsman', battingStyle: 'Right-handed', jerseyNumber: 10 },
    { name: 'Jasprit Bumrah', role: 'Bowler', bowlingStyle: 'Right-arm Fast', jerseyNumber: 93 },
    { name: 'Yuzvendra Chahal', role: 'Bowler', bowlingStyle: 'Right-arm Leg Spin', jerseyNumber: 3 },
    { name: 'Hardik Pandya', role: 'All-rounder', battingStyle: 'Right-handed', bowlingStyle: 'Right-arm Fast Medium', jerseyNumber: 33 },
    { name: 'Ravindra Jadeja', role: 'All-rounder', battingStyle: 'Left-handed', bowlingStyle: 'Left-arm Spin', jerseyNumber: 8 },
    { name: 'KL Rahul', role: 'WK-Batsman', battingStyle: 'Right-handed', jerseyNumber: 1 },
    { name: 'Rishabh Pant', role: 'WK-Batsman', battingStyle: 'Left-handed', jerseyNumber: 17 },
  ];

  const players = [];
  for (const p of playerData) {
    const player = await prisma.player.create({
      data: {
        teamId: team.id,
        name: p.name,
        role: p.role,
        battingStyle: p.battingStyle,
        bowlingStyle: p.bowlingStyle || null,
        jerseyNumber: p.jerseyNumber,
        status: 'ACTIVE' as any,
        runs: Math.floor(Math.random() * 500),
        wickets: Math.floor(Math.random() * 30),
        matches: Math.floor(Math.random() * 20),
      },
    });
    players.push(player);
  }

  console.log('Seed data created successfully!');
  console.log(`Super Admin: admin@cricketmanager.com / password123`);
  console.log(`Team Owner: rohit@example.com / password123`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
