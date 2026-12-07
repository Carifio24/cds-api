import * as Either from "effect/Either";
import * as S from "@effect/schema/Schema";
import type { Simplify } from "effect/Types";
import { parseError } from "@effect/schema/ParseResult";
import type { Request, Router } from "express";
import type { Attributes, CreationAttributes, InferCreationAttributes, ModelStatic, WhereOptions } from "sequelize";

import { BaseTrackingData } from "../models/base_tracking_data";
import { modelToEffectSchema, type ModelEffectSchema } from "../schema";
import { UpdateAttributes } from "../utils";

type AllGetter<Data> = () => Promise<Data[]>;
type Getter<Data extends BaseTrackingData<Data>> = (id: string) => Promise<Data | null>;
export type UpdateType<Data extends BaseTrackingData<Data>> = Simplify<Omit<InferCreationAttributes<Data>, "user_uuid">>;

export interface AddDataTrackingOptions<Data extends BaseTrackingData<Data>> {
  model: ModelStatic<Data>;
  submitter: (data: S.Schema.To<ModelEffectSchema<Data>>) => Promise<Data | null>;
  allGetter?: AllGetter<Data>;
  getter: Getter<Data>;
  updater: (id: string, data: UpdateType<Data>) => Promise<Data | null>;
  dataPath?: string;
}

function getDomainFromUrl(url: string): string | null {
  const regex = /^(?:https?:\/\/)?(?:www\.)?([^/\s]+)/i;
  const match = url.match(regex);
  return match ? match[1] : null; 
}

function isTestRequest(request: Request): boolean {
  const headers = request.headers;
  const url = headers.origin || headers.referer;
  if (!url) {
    return true;
  }

  const domain = getDomainFromUrl(url);
  if (domain === null) {
    return true;
  }

  return ["127.0.0.1", "", "::1"].includes(domain) ||
    domain.startsWith("localhost") ||
    domain.startsWith("192.168.") ||
    domain.startsWith("10.");
}


export async function defaultStoryDataUpdater<Data extends BaseTrackingData<Data>>(
  userUUID: string,
  update: UpdateType<Data>,
  modelClass: ModelStatic<Data>
) {

  const userUUIDKey = "user_uuid" as const;
  const whereOptions: WhereOptions<Attributes<BaseTrackingData<Data>>> = { [userUUIDKey]: userUUID };
  const data = await modelClass.findOne({ where: whereOptions });
  if (data === null) {
    const creationData: CreationAttributes<BaseTrackingData<Data>> = {
      user_uuid: userUUID,
      app_time_ms: update.app_time_ms ?? 0,
    };
    return modelClass.create(creationData);
  }

  const dbUpdate: UpdateAttributes<Data> = {
    last_updated: new Date();
  };
}


export function addDataTracking<Data extends BaseTrackingData<Data>>(
  router: Router,
  options: AddDataTrackingOptions<Data>
) {

  const path = options.dataPath ?? "/data";
  const dataSchema = modelToEffectSchema(options.model);
  const updateSchema = dataSchema.pipe(S.omit("user_uuid" as keyof InferCreationAttributes<Data>));

  router.put(path, async (req, res) => {
    const data = req.body;
    if (isTestRequest(req)) {
      data.test = true;
    }
    const maybe = S.decodeUnknownEither(dataSchema)(data);

    if (Either.isLeft(maybe)) {
      res.status(400).json({
        error: `Malformed data submission: ${parseError(maybe.left.error).toString()}`,
      });
      return;
    }

    const response = await options.submitter(maybe.right);
    if (response === null) {
      res.status(400).json({
        error: "Error creating data entry",
      });
      return;
    }

    res.json(response);
  });

  const allGetter: AllGetter<Data> = options.allGetter ?? (() => options.model.findAll());
  router.get(path, async (_req, res) => {
    const data = await allGetter();
    res.json(data); 
  });

  router.get(`${path}/:uuid`, async (req, res) => {
    const uuid = req.params.uuid as string;
    const response = await options.getter(uuid);
    if (response === null) {
      res.status(404).json({
        error: "Specified user data does not exist",
      });
      return;
    }

    res.json(response);
  });

  router.patch(`${path}/:uuid`, async (req, res) => {
    const data = req.body;
    if (isTestRequest(req)) {
      data.test = true;
    }

    const maybe = S.decodeUnknownEither(updateSchema)(data);
    if (Either.isLeft(maybe)) {
      console.error(maybe.left.error);
      res.status(400).json({
        error: `Malformed update submission: ${parseError(maybe.left.error).toString()}`,
      });
      return;
    }

    const uuid = req.params.uuid as string;
    const current = await options.getter(uuid);
    if (current === null) {
      res.status(404).json({
        error: "Specified user data does not exist",
      });
      return;
    }

    const updated = await options.updater(uuid, maybe.right);
    if (updated === null) {
      res.status(500).json({
        error: "Error updating user data",
      });
      return;
    }
    res.json(updated);
  });

  return router;
}
