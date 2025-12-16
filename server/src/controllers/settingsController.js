import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const DEFAULT_USER_ID = 'default-user';

export const getSettings = async (req, res) => {
  try {
    let settings = await prisma.appSettings.findUnique({
      where: { userId: DEFAULT_USER_ID },
    });

    // Create default settings if they don't exist
    if (!settings) {
      settings = await prisma.appSettings.create({
        data: {
          userId: DEFAULT_USER_ID,
          noVocalCues: false,
          louderRoundChange: false,
          endOfRoundWarning: 30,
          notificationsEnabled: true,
          soundEnabled: true,
        },
      });
    }

    res.json(settings);
  } catch (error) {
    console.error('Error fetching settings:', error);
    res.status(500).json({ error: 'Failed to fetch settings' });
  }
};

export const updateSettings = async (req, res) => {
  try {
    const {
      noVocalCues,
      louderRoundChange,
      endOfRoundWarning,
      notificationsEnabled,
      soundEnabled,
    } = req.body;

    const settings = await prisma.appSettings.upsert({
      where: { userId: DEFAULT_USER_ID },
      update: {
        noVocalCues,
        louderRoundChange,
        endOfRoundWarning,
        notificationsEnabled,
        soundEnabled,
      },
      create: {
        userId: DEFAULT_USER_ID,
        noVocalCues,
        louderRoundChange,
        endOfRoundWarning,
        notificationsEnabled,
        soundEnabled,
      },
    });

    res.json(settings);
  } catch (error) {
    console.error('Error updating settings:', error);
    res.status(500).json({ error: 'Failed to update settings' });
  }
};
