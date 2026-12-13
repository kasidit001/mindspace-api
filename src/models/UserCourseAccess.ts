import { DataTypes, Model, type CreationOptional, type ForeignKey, type InferAttributes, type InferCreationAttributes } from "sequelize";
import sequelize from "../config/database";
import { Course } from "./Course";
import { User } from "./User";

/**
 * Grants one user access to one restricted course (`user_course_access`).
 * A course with at least one row here is restricted: only the listed users and
 * SYSTEM_ADMIN can see it. A course with no rows stays open to everyone (as long as
 * it is published). See src/utils/courseAccess.ts for the SQL that enforces this.
 */
export class UserCourseAccess extends Model<InferAttributes<UserCourseAccess>, InferCreationAttributes<UserCourseAccess>> {
  declare id: CreationOptional<string>;
  declare userId: ForeignKey<User["id"]>;
  declare courseId: ForeignKey<Course["id"]>;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}

UserCourseAccess.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    userId: { type: DataTypes.UUID, allowNull: false, field: "user_id" },
    courseId: { type: DataTypes.UUID, allowNull: false, field: "course_id" },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  },
  {
    sequelize,
    modelName: "UserCourseAccess",
    tableName: "user_course_access",
    indexes: [{ unique: true, fields: ["user_id", "course_id"] }],
  }
);

// Declared so sync() creates the foreign keys (with cascade) when it builds the table itself.
UserCourseAccess.belongsTo(User, { foreignKey: "userId", onDelete: "CASCADE", onUpdate: "CASCADE" });
UserCourseAccess.belongsTo(Course, { foreignKey: "courseId", onDelete: "CASCADE", onUpdate: "CASCADE" });

export default UserCourseAccess;
