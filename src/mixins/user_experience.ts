import type { Router } from "express";
import * as S from "@effect/schema/Schema";
import * as Either from "effect/Either";

import { ExperienceRating } from "../models/user_experience";
import { getUserExperienceForStory, GetUserExperienceOptions, setExperienceInfoForStory } from "../database";
import { logger } from "../logger";

export interface AddUserExperienceOptions {
  path?: string;
  storyName: string;
  dev?: string;
}

export function addUserExperience(router: Router, options: AddUserExperienceOptions) {
  const path = options.path ?? "/user-experience";
  const storyName = options.storyName;

  router.put(path, async (req, res) => {
    const schema = S.struct({
      story_name: S.string,
      comments: S.optional(S.string),
      uuid: S.string,
      question: S.string,
      rating: S.optional(S.enums(ExperienceRating)),
      dev: S.optional(S.boolean),
    });
    const content = {
      ...req.body,
      story_name: storyName,
    };
    const maybe = S.decodeUnknownEither(schema)(content);
    if (Either.isLeft(maybe)) {
      res.status(400).json({
        success: false,
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-expect-error The generated schema has a properties field
        error: `Invalid request body; should have the following schema: ${JSON.stringify(JSONSchema.make(schema).properties)}`,
      });
      return;
    }
  
    const data = maybe.right;
    const experienceInfo = await setExperienceInfoForStory(data);
    if (experienceInfo !== null) {
      res.json({
        success: true,
        rating: experienceInfo.toJSON(),
      });
    } else {
      res.status(500).json({
        success: false,
        error: "Error creating user experience info",
      });
    }
  }); 
  
  router.get(`${path}/:uuid`, async (req, res) => {
    const uuid = req.params.uuid as string;
    const devString = (req.query.dev as string)?.toLowerCase();
    const options: GetUserExperienceOptions = { uuid, storyName };
    const dev = devString === "true" ? true : (devString === "false" ? false : undefined);
    if (dev != undefined) {
      options.dev = dev;
    }
    const ratings = await getUserExperienceForStory(options)
      .catch(error => {
        logger.error(error);
        return null;
      });
  
    if (ratings === null) {
      let error = `There was an error finding a user experience rating for used ${uuid}, story ${storyName}`;
      if (dev != null) {
        const version = dev ? "dev" : "production";
        error += ` from the ${version} version`;
      }
      res.status(500).json({ error });
      return;
    }
  
    if (ratings.length === 0) {
      let error = `User ${uuid} does not have any user experience ratings for story ${storyName}`;
      if (dev) {
        const version = dev ? "dev" : "production";
        error += ` from the ${version} version`;
      }
      res.status(404).json({ error });
      return;
    }
  
    res.json({ ratings });
  });

  return router;

}
