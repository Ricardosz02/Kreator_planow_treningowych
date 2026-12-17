import { beforeEach, describe, expect, it } from "vitest";
import { WorkoutPlanBuilder } from "../../src/builders/workoutPlanBuilder";
import { ValidationError } from "../../src/errors/appErrors";
import { Exercise } from "../../src/models/workoutPlan.types";

describe("WorkoutPlanBuilder Unit Tests", () => {
  let builder: WorkoutPlanBuilder;

  const createValidExercise = (
    overrides: Partial<Exercise> = {},
  ): Exercise => ({
    name: "Barbell Bench Press",
    sets: 4,
    reps: 8,
    weightKg: 80,
    rpe: 8,
    restSeconds: 120,
    ...overrides,
  });

  beforeEach(() => {
    builder = new WorkoutPlanBuilder();
  });

  it("should build a valid workout plan with trimmed title and exercise name", () => {
    const exercise = createValidExercise({
      name: "  Incline Dumbbell Press  ",
    });

    const plan = builder
      .setTitle("  Upper Body Power  ")
      .setTargetMuscleGroup("  Chest & Triceps  ")
      .addExercise(exercise)
      .build();

    expect(plan.title).toBe("Upper Body Power");
    expect(plan.targetMuscleGroup).toBe("Chest & Triceps");
    expect(plan.exercises).toHaveLength(1);
    expect(plan.exercises[0].name).toBe("Incline Dumbbell Press");
  });

  it("should throw ValidationError when building a plan with an empty title", () => {
    const exercise = createValidExercise();
    builder.setTitle("   ").addExercise(exercise);

    const buildPlan = () => builder.build();

    expect(buildPlan).toThrow(ValidationError);
    expect(buildPlan).toThrow("Workout plan title cannot be empty.");
  });

  it("should throw ValidationError when building a plan without any exercises", () => {
    builder.setTitle("Empty Routine");

    const buildPlan = () => builder.build();

    expect(buildPlan).toThrow(ValidationError);
    expect(buildPlan).toThrow(
      "Workout plan must contain at least one exercise.",
    );
  });

  it("should throw ValidationError when adding an exercise with negative weight", () => {
    const invalidExercise = createValidExercise({ weightKg: -10 });

    const addInvalidExercise = () => builder.addExercise(invalidExercise);

    expect(addInvalidExercise).toThrow(ValidationError);
    expect(addInvalidExercise).toThrow("Weight cannot be negative.");
  });

  it("should throw ValidationError when adding an exercise with zero sets or reps", () => {
    const invalidExercise = createValidExercise({ sets: 0, reps: 8 });

    const addInvalidExercise = () => builder.addExercise(invalidExercise);

    expect(addInvalidExercise).toThrow(ValidationError);
    expect(addInvalidExercise).toThrow(
      "Sets and reps must be greater than zero.",
    );
  });

  it("should throw ValidationError when adding an exercise with RPE outside 1-10 range", () => {
    const invalidExercise = createValidExercise({ rpe: 11 });

    const addInvalidExercise = () => builder.addExercise(invalidExercise);

    expect(addInvalidExercise).toThrow(ValidationError);
    expect(addInvalidExercise).toThrow("RPE must be between 1 and 10.");
  });

  it("should throw ValidationError when exceeding the maximum limit of 15 exercises", () => {
    for (let index = 1; index <= 15; index += 1) {
      builder.addExercise(createValidExercise({ name: `Exercise ${index}` }));
    }
    const extraExercise = createValidExercise({ name: "Exercise 16" });

    const addExtraExercise = () => builder.addExercise(extraExercise);

    expect(addExtraExercise).toThrow(ValidationError);
    expect(addExtraExercise).toThrow("Cannot exceed 15 exercises per plan.");
  });

  it("should clear previous title, muscle group, and exercises after reset", () => {
    builder
      .setTitle("Leg Day")
      .setTargetMuscleGroup("Legs")
      .addExercise(createValidExercise({ name: "Squat" }));

    builder.reset();
    const newPlan = builder
      .setTitle("Pull Day")
      .addExercise(createValidExercise({ name: "Barbell Row" }))
      .build();

    expect(newPlan.title).toBe("Pull Day");
    expect(newPlan.targetMuscleGroup).toBe("Full Body");
    expect(newPlan.exercises).toHaveLength(1);
    expect(newPlan.exercises[0].name).toBe("Barbell Row");
  });
});
