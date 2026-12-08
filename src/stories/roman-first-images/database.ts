import * as S from "@effect/schema/Schema";
import type { CreationAttributes } from "sequelize";

import { logger } from "../../logger";
import { ModelEffectSchema } from "../../schema";
import { RomanFirstImagesData } from "./models";
import { UpdateAttributes } from "../../utils";

type RomanFirstImagesEntryT = S.Schema.To<ModelEffectSchema<RomanFirstImagesData>>;
type RomanFirstImagesUpdateT = Omit<RomanFirstImagesEntryT, "user_uuid">;

export async function submitRomanFirstImagesData(data: RomanFirstImagesEntryT): Promise<RomanFirstImagesData | null> {
  logger.verbose(`Attempting to submit roman-first-look data for user ${data.user_uuid}`);
  return RomanFirstImagesData.upsert(data).then(([item, _]) => item);
}

export async function getRomanFirstImagesData(userUUID: string): Promise<RomanFirstImagesData | null> {
  return RomanFirstImagesData.findOne({
    where: { user_uuid: userUUID },
  });
}

export async function updateRomanFirstImagesData(userUUID: string, update: RomanFirstImagesUpdateT): Promise<RomanFirstImagesData | null> {
  const data = await RomanFirstImagesData.findOne({ where: { user_uuid: userUUID } });
  if (data === null) {
    const creationData: CreationAttributes<RomanFirstImagesData> = {
      user_uuid: userUUID,
      app_time_ms: update.app_time_ms ?? 0,
    };
    return RomanFirstImagesData.create(creationData);
  }

  const dbUpdate: UpdateAttributes<RomanFirstImagesData> = {
    last_updated: new Date(),
  };

  const countKeys = [
    "app_time_ms",
    "image_a_time_ms",
    "image_a_selected_count",
    "image_a_selected_picker_count",
    "image_a_selected_list_count",
    "tour_a_time_ms",
    "image_b_time_ms",
    "image_b_selected_count",
    "image_b_selected_picker_count",
    "image_b_selected_list_count",
    "tour_b_time_ms",
    "image_c_time_ms",
    "image_c_selected_count",
    "image_c_selected_picker_count",
    "image_c_selected_list_count",
    "tour_c_time_ms",
    "image_d_time_ms",
    "image_d_selected_count",
    "image_d_selected_picker_count",
    "image_d_selected_list_count",
    "tour_d_time_ms",
    "image_e_time_ms",
    "image_e_selected_count",
    "image_e_selected_picker_count",
    "image_e_selected_list_count",
    "tour_e_time_ms",
    "image_f_time_ms",
    "image_f_selected_count",
    "image_f_selected_picker_count",
    "image_f_selected_list_count",
    "tour_f_time_ms",
  ] as const;

  for (const key of countKeys) {
    const delta = update[key];
    if (delta) {
      dbUpdate[key] = data[key] + delta;
    }
  }

  const arraysKeysToConcat = [
    "tour_a_steps",
    "tour_a_comparison_images",
    "tour_a_objects_of_interest",
    "tour_b_steps",
    "tour_b_comparison_images",
    "tour_b_objects_of_interest",
    "tour_c_steps",
    "tour_c_comparison_images",
    "tour_c_objects_of_interest",
    "tour_d_steps",
    "tour_d_comparison_images",
    "tour_d_objects_of_interest",
    "tour_e_steps",
    "tour_e_comparison_images",
    "tour_e_objects_of_interest",
    "tour_f_steps",
    "tour_f_comparison_images",
    "tour_f_objects_of_interest",
  ] as const;

  for (const key of arraysKeysToConcat) {
    const delta = update[key];
    if (delta) {
      dbUpdate[key] = data[key].concat(delta);
    }
  }

  await data.update(dbUpdate).catch(_err => null);
  return data.save();
}
