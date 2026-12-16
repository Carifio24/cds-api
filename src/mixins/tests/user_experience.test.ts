/* eslint-disable @typescript-eslint/no-floating-promises */

import { beforeAll, afterAll, beforeEach, describe, it, expect } from "@jest/globals";
import type { Express } from "express";
import { type Sequelize } from "sequelize";
import { v4 } from "uuid";

import { createTestApp, getTestDatabaseConnection, randomEnum, randomStory } from "../../../tests/utils";
import { ExperienceRating, UserExperienceRating } from "../../models/user_experience";
import { Story } from "../../models";
import { storyRouter } from "../../story_router";

interface RandomUserExperienceRatingParams {
  uuid?: string;
  story?: Story;
  dev?: boolean;
}

async function createRandomUserExperienceRating(params?: RandomUserExperienceRatingParams): Promise<UserExperienceRating> {
  const ratingStory = params?.story ?? await randomStory();
  return UserExperienceRating.create({
    story_name: ratingStory.name,
    rating: randomEnum(ExperienceRating),
    uuid: params?.uuid ?? v4(),
    comments: v4(),
    question: v4(),
    dev: params?.dev ?? false,
  });
}

describe("Test user experience mixin functionality", () => {
  let testDB: Sequelize;
  let testApp: Express;
  let story: Story;

  beforeAll(async () => {
    testDB = await getTestDatabaseConnection();
    testApp = await createTestApp(testDB);
    story = await randomStory();
    const router = storyRouter({ storyName: story.name, userExperience: true, visit: false });
    testApp.use("/random-story", router);
    for (const model of Object.values(testDB.models)) {
      await model.sync();
    }
  });

  afterAll(async () => {
    await testDB.close();
  });


});
