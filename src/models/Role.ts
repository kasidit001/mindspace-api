import { DataTypes, Model, type CreationOptional, type InferAttributes, type InferCreationAttributes } from "sequelize";
import sequelize from "../config/database";

/** A role name. SYSTEM_ADMIN and USER are seeded; a SYSTEM_ADMIN can add others. */
export type RoleName = string;

/**
 * Lookup table for account roles. Rows are seeded (see syncModels) rather than
 * hardcoded as a Postgres ENUM column, so a future role can be added with a
 * plain INSERT instead of an ALTER TYPE migration.
 */
export class Role extends Model<InferAttributes<Role>, InferCreationAttributes<Role>> {
  declare id: CreationOptional<number>;
  declare name: RoleName;
  declare description: string | null;
  /** Permission keys (see utils/permissions). Ignored for SYSTEM_ADMIN, which holds them all. */
  declare permissions: CreationOptional<string[]>;
  /** SYSTEM_ADMIN and USER: cannot be renamed, deleted or have their permissions edited. */
  declare isSystem: CreationOptional<boolean>;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}

Role.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    description: { type: DataTypes.STRING, allowNull: true },
    permissions: { type: DataTypes.JSONB, allowNull: false, defaultValue: [] },
    isSystem: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false, field: "is_system" },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  },
  {
    sequelize,
    modelName: "Role",
    tableName: "roles",
  }
);

export default Role;
