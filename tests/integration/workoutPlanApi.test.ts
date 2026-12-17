import { Express } from "express";
import request from "supertest";
import { beforeEach, describe, expect, it } from "vitest";
import { createApp } from "../../src/app";
import { CreateWorkoutPlanInput } from "../../src/models/workoutPlan.types";
import { InMemoryWorkoutPlanRepository } from "../../src/repositories/inMemoryWorkoutPlanRepository";

describe("Workout Plans API Integration Tests", () => {
  let app: Express;
  let repository: InMemoryWorkoutPlanRepository;

  const createValidPlanPayload = (
    overrides: Partial<CreateWorkoutPlanInput> = {},
  ): CreateWorkoutPlanInput => ({
    title: "Push Day A",
    targetMuscleGroup: "Chest & Triceps",
    exercises: [
      {
        name: "Barbell Bench Press",
        sets: 4,
        reps: 8,
        weightKg: 80,
        rpe: 8,
        restSeconds: 120,
      },
      {
        name: "Incline Dumbbell Press",
        sets: 3,
        reps: 10,
        weightKg: 30,
        rpe: 7,
        restSeconds: 90,
      },
    ],
    ...overrides,
  });

  beforeEach(() => {
    repository = new InMemoryWorkoutPlanRepository();
    app = createApp(repository);
  });

  it("POST /api/workout-plans should create a plan and return calculated metrics with status 201", async () => {
    const payload = createValidPlanPayload();

    const response = await request(app)
      .post("/api/workout-plans")
      .send(payload);

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data.id).toBeDefined();
    expect(response.body.data.createdAt).toBeDefined();
    expect(response.body.data.title).toBe("Push Day A");
    expect(response.body.data.metrics).toEqual({
      totalVolumeKg: 3460,
      averageRpe: 7.5,
      estimatedDurationMinutes: 18,
    });
  });

  it("POST /api/workout-plans should return 400 when workout plan title is empty", async () => {
    const payload = createValidPlanPayload({ title: "   " });

    const response = await request(app)
      .post("/api/workout-plans")
      .send(payload);

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.error).toBe("Workout plan title cannot be empty.");
  });

  it("POST /api/workout-plans should return 400 when exercise RPE is out of valid range", async () => {
    const payload = createValidPlanPayload({
      exercises: [
        {
          name: "Overhead Press",
          sets: 4,
          reps: 6,
          weightKg: 50,
          rpe: 12,
          restSeconds: 120,
        },
      ],
    });

    const response = await request(app)
      .post("/api/workout-plans")
      .send(payload);

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.error).toBe("RPE must be between 1 and 10.");
  });

  it("POST /api/workout-plans should return 400 when exercises array is empty", async () => {
    const payload = createValidPlanPayload({ exercises: [] });

    const response = await request(app)
      .post("/api/workout-plans")
      .send(payload);

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.error).toBe(
      "Workout plan must contain at least one exercise.",
    );
  });

  it("GET /api/workout-plans should return all saved workout plans with status 200", async () => {
    await request(app)
      .post("/api/workout-plans")
      .send(createValidPlanPayload({ title: "Push Day" }));
    await request(app)
      .post("/api/workout-plans")
      .send(
        createValidPlanPayload({ title: "Leg Day", targetMuscleGroup: "Legs" }),
      );

    const response = await request(app).get("/api/workout-plans");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveLength(2);
  });

  it("GET /api/workout-plans?muscleGroup should filter plans case-insensitively", async () => {
    await request(app)
      .post("/api/workout-plans")
      .send(
        createValidPlanPayload({
          title: "Push Day",
          targetMuscleGroup: "Chest & Triceps",
        }),
      );
    await request(app)
      .post("/api/workout-plans")
      .send(
        createValidPlanPayload({
          title: "Lower Body",
          targetMuscleGroup: "Legs & Glutes",
        }),
      );

    const response = await request(app).get(
      "/api/workout-plans?muscleGroup=legs",
    );

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(1);
    expect(response.body.data[0].title).toBe("Lower Body");
  });

  it("GET /api/workout-plans/:id should return a single workout plan when it exists", async () => {
    const createResponse = await request(app)
      .post("/api/workout-plans")
      .send(createValidPlanPayload({ title: "Pull Day" }));
    const createdId = createResponse.body.data.id;

    const response = await request(app).get(`/api/workout-plans/${createdId}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.id).toBe(createdId);
    expect(response.body.data.title).toBe("Pull Day");
  });

  it("GET /api/workout-plans/:id should return 404 when plan does not exist", async () => {
    const missingId = "non-existent-id";

    const response = await request(app).get(`/api/workout-plans/${missingId}`);

    expect(response.status).toBe(404);
    expect(response.body.success).toBe(false);
    expect(response.body.error).toBe(
      `Workout plan with id '${missingId}' was not found.`,
    );
  });

  it("PUT /api/workout-plans/:id should update plan, preserve metadata, and recalculate metrics", async () => {
    const createResponse = await request(app)
      .post("/api/workout-plans")
      .send(createValidPlanPayload());
    const originalPlan = createResponse.body.data;
    const updatedPayload: CreateWorkoutPlanInput = {
      title: "Heavy Strength Day",
      targetMuscleGroup: "Full Body",
      exercises: [
        {
          name: "Barbell Squat",
          sets: 5,
          reps: 5,
          weightKg: 100,
          rpe: 9,
          restSeconds: 180,
        },
      ],
    };

    const response = await request(app)
      .put(`/api/workout-plans/${originalPlan.id}`)
      .send(updatedPayload);

    expect(response.status).toBe(200);
    expect(response.body.data.id).toBe(originalPlan.id);
    expect(response.body.data.createdAt).toBe(originalPlan.createdAt);
    expect(response.body.data.title).toBe("Heavy Strength Day");
    expect(response.body.data.metrics).toEqual({
      totalVolumeKg: 2500,
      averageRpe: 9,
      estimatedDurationMinutes: 19,
    });
  });

  it("PUT /api/workout-plans/:id should return 404 when updating a non-existent plan", async () => {
    const missingId = "missing-plan-id";
    const payload = createValidPlanPayload();

    const response = await request(app)
      .put(`/api/workout-plans/${missingId}`)
      .send(payload);

    expect(response.status).toBe(404);
    expect(response.body.success).toBe(false);
    expect(response.body.error).toBe(
      `Workout plan with id '${missingId}' was not found.`,
    );
  });

  it("DELETE /api/workout-plans/:id should remove an existing plan and return 204", async () => {
    const createResponse = await request(app)
      .post("/api/workout-plans")
      .send(createValidPlanPayload());
    const createdId = createResponse.body.data.id;

    const deleteResponse = await request(app).delete(
      `/api/workout-plans/${createdId}`,
    );
    const getAfterDeleteResponse = await request(app).get(
      `/api/workout-plans/${createdId}`,
    );

    expect(deleteResponse.status).toBe(204);
    expect(getAfterDeleteResponse.status).toBe(404);
  });

  it("DELETE /api/workout-plans/:id should return 404 when deleting a non-existent plan", async () => {
    const missingId = "unknown-plan-id";

    const response = await request(app).delete(
      `/api/workout-plans/${missingId}`,
    );

    expect(response.status).toBe(404);
    expect(response.body.success).toBe(false);
    expect(response.body.error).toBe(
      `Workout plan with id '${missingId}' was not found.`,
    );
  });
});
