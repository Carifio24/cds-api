import { CreationOptional, DataTypes, Sequelize } from "sequelize";
import { BaseTrackingData } from "../../../models/base_tracking_data";

export class RomanFirstImagesData extends BaseTrackingData<RomanFirstImagesData> {
  declare initial_image: CreationOptional<number>;

  declare tour_a_steps: CreationOptional<string[]>;
  declare tour_a_objects_of_interest: CreationOptional<string[]>;
  declare tour_a_comparison_images: CreationOptional<string[]>;
  declare tour_a_time_ms: CreationOptional<number>;
  declare image_a_time_ms: CreationOptional<number>;
  declare image_a_selected_count: CreationOptional<number>;
  declare image_a_selected_picker_count: CreationOptional<number>;
  declare image_a_selected_list_count: CreationOptional<number>;

  declare tour_b_steps: CreationOptional<string[]>;
  declare tour_b_objects_of_interest: CreationOptional<string[]>;
  declare tour_b_comparison_images: CreationOptional<string[]>;
  declare tour_b_time_ms: CreationOptional<number>;
  declare image_b_time_ms: CreationOptional<number>;
  declare image_b_selected_count: CreationOptional<number>;
  declare image_b_selected_picker_count: CreationOptional<number>;
  declare image_b_selected_list_count: CreationOptional<number>;

  declare tour_c_steps: CreationOptional<string[]>;
  declare tour_c_objects_of_interest: CreationOptional<string[]>;
  declare tour_c_comparison_images: CreationOptional<string[]>;
  declare tour_c_time_ms: CreationOptional<number>;
  declare image_c_time_ms: CreationOptional<number>;
  declare image_c_selected_count: CreationOptional<number>;
  declare image_c_selected_picker_count: CreationOptional<number>;
  declare image_c_selected_list_count: CreationOptional<number>;

  declare tour_d_steps: CreationOptional<string[]>;
  declare tour_d_objects_of_interest: CreationOptional<string[]>;
  declare tour_d_comparison_images: CreationOptional<string[]>;
  declare tour_d_time_ms: CreationOptional<number>;
  declare image_d_time_ms: CreationOptional<number>;
  declare image_d_selected_count: CreationOptional<number>;
  declare image_d_selected_picker_count: CreationOptional<number>;
  declare image_d_selected_list_count: CreationOptional<number>;

  declare tour_e_steps: CreationOptional<string[]>;
  declare tour_e_objects_of_interest: CreationOptional<string[]>;
  declare tour_e_comparison_images: CreationOptional<string[]>;
  declare tour_e_time_ms: CreationOptional<number>;
  declare image_e_time_ms: CreationOptional<number>;
  declare image_e_selected_count: CreationOptional<number>;
  declare image_e_selected_picker_count: CreationOptional<number>;
  declare image_e_selected_list_count: CreationOptional<number>;

  declare tour_f_steps: CreationOptional<string[]>;
  declare tour_f_objects_of_interest: CreationOptional<string[]>;
  declare tour_f_comparison_images: CreationOptional<string[]>;
  declare tour_f_time_ms: CreationOptional<number>;
  declare image_f_time_ms: CreationOptional<number>;
  declare image_f_selected_count: CreationOptional<number>;
  declare image_f_selected_picker_count: CreationOptional<number>;
  declare image_f_selected_list_count: CreationOptional<number>;
}

export function initializeRomanFirstImagesDataModel(sequelize: Sequelize) {
  RomanFirstImagesData.init({
    initial_image: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },

    tour_a_steps: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    tour_a_objects_of_interest: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    tour_a_comparison_images: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    tour_a_time_ms: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    image_a_time_ms: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    image_a_selected_count: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    image_a_selected_picker_count: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    image_a_selected_list_count: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },

    tour_b_steps: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    tour_b_objects_of_interest: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    tour_b_comparison_images: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    tour_b_time_ms: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    image_b_time_ms: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    image_b_selected_count: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    image_b_selected_picker_count: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    image_b_selected_list_count: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },

    tour_c_steps: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    tour_c_objects_of_interest: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    tour_c_time_ms: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    tour_c_comparison_images: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    image_c_time_ms: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    image_c_selected_count: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    image_c_selected_picker_count: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    image_c_selected_list_count: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },

    tour_d_steps: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    tour_d_objects_of_interest: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    tour_d_time_ms: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    tour_d_comparison_images: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    image_d_time_ms: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    image_d_selected_count: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    image_d_selected_picker_count: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    image_d_selected_list_count: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },

    tour_e_steps: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    tour_e_objects_of_interest: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    tour_e_time_ms: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    tour_e_comparison_images: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    image_e_time_ms: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    image_e_selected_count: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    image_e_selected_picker_count: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    image_e_selected_list_count: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },

    tour_f_steps: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    tour_f_objects_of_interest: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    tour_f_time_ms: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    tour_f_comparison_images: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    image_f_time_ms: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    image_f_selected_count: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    image_f_selected_picker_count: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    image_f_selected_list_count: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },

    ...BaseTrackingData.ATTRIBUTES,
  }, {
    sequelize,
  });
}
