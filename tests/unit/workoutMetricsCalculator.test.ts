import { beforeEach, describe, expect, it } from "vitest";
import { WorkoutPlan } from "../../src/models/workoutPlan.types";
import { WorkoutMetricsCalculator } from "../../src/services/workoutMetricsCalculator";

describe("WorkoutMetricsCalculator Unit Tests", () => {
  let calculator: WorkoutMetricsCalculator;

  beforeEach(() => {
    calculator = new WorkoutMetricsCalculator();
  });

  it("should calculate total volume accurately across multiple exercises", () => {
    const plan: WorkoutPlan = {
      title: "Push Day",
      targetMuscleGroup: "Chest & Shoulders",
      exercises: [
        {
          name: "Bench Press",
          sets: 4,
          reps: 10,
          weightKg: 60,
          rpe: 8,
          restSeconds: 120,
        },
        {
          name: "Dumbbell Flyes",
          sets: 3,
          reps: 12,
          weightKg: 15,
          rpe: 7,
          restSeconds: 60,
        },
      ],
    };

    const totalVolume = calculator.calculateTotalVolume(plan);

    expect(totalVolume).toBe(2940);
  });

  it("should return zero volume for bodyweight exercises with 0 kg external weight", () => {
    const plan: WorkoutPlan = {
      title: "Calisthenics Basics",
      targetMuscleGroup: "Upper Body",
      exercises: [
        {
          name: "Pull Ups",
          sets: 4,
          reps: 10,
          weightKg: 0,
          rpe: 8,
          restSeconds: 90,
        },
      ],
    };

    const totalVolume = calculator.calculateTotalVolume(plan);

    expect(totalVolume).toBe(0);
  });

  it("should calculate average RPE rounded to two decimal places", () => {
    const plan: WorkoutPlan = {
      title: "Strength Mix",
      targetMuscleGroup: "Full Body",
      exercises: [
        {
          name: "Squat",
          sets: 4,
          reps: 5,
          weightKg: 100,
          rpe: 9,
          restSeconds: 180,
        },
        {
          name: "Bench Press",
          sets: 4,
          reps: 6,
          weightKg: 80,
          rpe: 8,
          restSeconds: 120,
        },
        {
          name: "Barbell Row",
          sets: 3,
          reps: 8,
          weightKg: 70,
          rpe: 8,
          restSeconds: 90,
        },
      ],
    };

    const averageRpe = calculator.calculateAverageRpe(plan);

    expect(averageRpe).toBe(8.33);
  });

  it("should estimate workout duration in minutes and round up fractional minutes", () => {
    const plan: WorkoutPlan = {
      title: "Quick Strength",
      targetMuscleGroup: "Legs",
      exercises: [
        {
          name: "Romanian Deadlift",
          sets: 4,
          reps: 8,
          weightKg: 90,
          rpe: 8,
          restSeconds: 90,
        },
      ],
    };

    const durationMinutes = calculator.estimateDurationMinutes(plan);

    expect(durationMinutes).toBe(9);
  });
});
