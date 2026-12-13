import { DataTypes, Model, type CreationOptional, type InferAttributes, type InferCreationAttributes } from "sequelize";
import sequelize from "../config/database";

export type MenuArea = "main" | "admin";
export const MENU_AREAS: readonly MenuArea[] = ["main", "admin"];

/**
 * One entry of the app navigation. `main` items form the top bar, `admin` items the admin
 * sidebar. An item with a `permission` is shown only to viewers holding it; no permission
 * means everyone. The built-in items are seeded and flagged `isSystem`.
 */
export class MenuItem extends Model<InferAttributes<MenuItem>, InferCreationAttributes<MenuItem>> {
  declare id: CreationOptional<string>;
  declare key: string;
  declare area: MenuArea;
  declare labelEn: string;
  declare labelTh: string | null;
  declare path: string;
  declare icon: string;
  declare permission: string | null;
  declare sortOrder: CreationOptional<number>;
  declare visible: CreationOptional<boolean>;
  declare isSystem: CreationOptional<boolean>;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}

MenuItem.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    key: { type: DataTypes.STRING, allowNull: false, unique: true },
    area: { type: DataTypes.STRING, allowNull: false },
    labelEn: { type: DataTypes.STRING, allowNull: false, field: "label_en" },
    labelTh: { type: DataTypes.STRING, allowNull: true, field: "label_th" },
    path: { type: DataTypes.STRING, allowNull: false },
    icon: { type: DataTypes.STRING, allowNull: false, defaultValue: "Circle" },
    permission: { type: DataTypes.STRING, allowNull: true },
    sortOrder: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0, field: "sort_order" },
    visible: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
    isSystem: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false, field: "is_system" },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  },
  { sequelize, modelName: "MenuItem", tableName: "menu_items" }
);

export default MenuItem;
