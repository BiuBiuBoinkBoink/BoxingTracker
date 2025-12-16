import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const DEFAULT_USER_ID = 'default-user';

export const getProfile = async (req, res) => {
  try {
    let profile = await prisma.userProfile.findUnique({
      where: { id: DEFAULT_USER_ID },
    });

    // Create default profile if it doesn't exist
    if (!profile) {
      profile = await prisma.userProfile.create({
        data: {
          id: DEFAULT_USER_ID,
          boxingLevel: 'Beginner',
          fitnessLevel: 'Beginner',
          stance: 'Orthodox',
          weight: 70,
          gender: 'Other',
        },
      });
    }

    res.json(profile);
  } catch (error) {
    console.error('Error fetching profile:', error);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
};

export const createOrUpdateProfile = async (req, res) => {
  try {
    const { boxingLevel, fitnessLevel, stance, weight, gender } = req.body;

    const profile = await prisma.userProfile.upsert({
      where: { id: DEFAULT_USER_ID },
      update: {
        boxingLevel,
        fitnessLevel,
        stance,
        weight,
        gender,
      },
      create: {
        id: DEFAULT_USER_ID,
        boxingLevel,
        fitnessLevel,
        stance,
        weight,
        gender,
      },
    });

    res.json(profile);
  } catch (error) {
    console.error('Error updating profile:', error);
    res.status(500).json({ error: 'Failed to update profile' });
  }
};
