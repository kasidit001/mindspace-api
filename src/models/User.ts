import { DataTypes, Model, type CreationOptional, type ForeignKey, type InferAttributes, type InferCreationAttributes } from "sequelize";
import sequelize from "../config/database";
import { Role } from "./Role";

export class User extends Model<InferAttributes<User>, InferCreationAttributes<User>> {
  declare id: CreationOptional<string>;
  declare name: string;
  declare email: string;
  // Never selected back to a client — see src/services/auth.service.ts (hash/verify)
  // and the AuthResult shape (src/interfaces/auth.interface.ts), built in
  // src/usecases/auth/{AuthenticationUseCase,SignUpUseCase}.ts, which strips this before responding.
  // Null for accounts created through Google sign-in (they have no password).
  declare passwordHash: string | null;
  // Google's stable account id (the ID token `sub`); null for password-only accounts.
  declare googleSub: string | null;
  declare roleId: ForeignKey<Role["id"]>;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}

User.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    passwordHash: {
      type: DataTypes.STRING,
      allowNull: true,
      field: "password_hash",
    },
    googleSub: {
      type: DataTypes.STRING,
      allowNull: true,
      unique: true,
      field: "google_sub",
    },
    roleId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: "role_id",
    },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  },
  {
    sequelize,
    modelName: "User",
    tableName: "users",
  }
);

Role.hasMany(User, { foreignKey: "roleId", as: "users" });
User.belongsTo(Role, { foreignKey: "roleId", as: "role" });

export default User;
