import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getAllWorkouts = async (req, res) => {
  try {
    const workouts = await prisma.workout.findMany({
      orderBy: { date: 'desc' },
    });
    res.json(workouts);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch workouts' });
  }
};

export const getWorkoutById = async (req, res) => {
  try {
    const { id } = req.params;
    const workout = await prisma.workout.findUnique({
      where: { id },
    });

    if (!workout) {
      return res.status(404).json({ error: 'Workout not found' });
    }

    res.json(workout);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch workout' });
  }
};

export const createWorkout = async (req, res) => {
  try {
    const { duration, rounds, roundTime, restTime, warmupTime, notes, presetName } = req.body;

    const workout = await prisma.workout.create({
      data: {
        duration,
        rounds,
        roundTime,
        restTime,
        warmupTime: warmupTime || 0,
        notes,
        presetName,
        userId: 'default-user',
      },
    });

    res.status(201).json(workout);
  } catch (error) {
    console.error('Error creating workout:', error);
    res.status(500).json({ error: 'Failed to create workout' });
  }
};

export const updateWorkout = async (req, res) => {
  try {
    const { id } = req.params;
    const { duration, rounds, roundTime, restTime, warmupTime, notes, presetName } = req.body;

    const workout = await prisma.workout.update({
      where: { id },
      data: {
        duration,
        rounds,
        roundTime,
        restTime,
        warmupTime: warmupTime || 0,
        notes,
        presetName,
      },
    });

    res.json(workout);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update workout' });
  }
};

export const deleteWorkout = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.workout.delete({
      where: { id },
    });

    res.json({ message: 'Workout deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete workout' });
  }
};
