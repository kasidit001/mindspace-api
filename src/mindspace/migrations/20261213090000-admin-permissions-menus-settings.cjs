'use strict';

/**
 * Role permissions, the menu_items table and the system_settings table.
 * - roles gains description, permissions (JSONB list of keys) and is_system.
 * - menu_items holds the editable navigation (the API seeds the built-ins at startup).
 * - system_settings holds key/value settings.
 * Mirrors src/models/{Role,MenuItem,SystemSetting}.ts. Idempotent: the API's startup
 * sync()/ensureRoleColumns() may already have created any of it.
 */
module.exports = {
  async up(queryInterface, Sequelize) {
    const q = queryInterface.sequelize;
    await q.query(`ALTER TABLE roles ADD COLUMN IF NOT EXISTS description VARCHAR(255);`);
    await q.query(`ALTER TABLE roles ADD COLUMN IF NOT EXISTS permissions JSONB NOT NULL DEFAULT '[]'::jsonb;`);
    await q.query(`ALTER TABLE roles ADD COLUMN IF NOT EXISTS is_system BOOLEAN NOT NULL DEFAULT false;`);
    await q.query(`UPDATE roles SET is_system = true WHERE name IN ('SYSTEM_ADMIN', 'USER');`);

    const tables = await queryInterface.showAllTables();
    if (!tables.includes('menu_items')) {
      await queryInterface.createTable('menu_items', {
        id: { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
        key: { type: Sequelize.STRING, allowNull: false, unique: true },
        area: { type: Sequelize.STRING, allowNull: false },
        label_en: { type: Sequelize.STRING, allowNull: false },
        label_th: { type: Sequelize.STRING },
        path: { type: Sequelize.STRING, allowNull: false },
        icon: { type: Sequelize.STRING, allowNull: false, defaultValue: 'Circle' },
        permission: { type: Sequelize.STRING },
        sort_order: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },
        visible: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: true },
        is_system: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
        createdAt: { type: Sequelize.DATE },
        updatedAt: { type: Sequelize.DATE },
      });
    }
    if (!tables.includes('system_settings')) {
      await queryInterface.createTable('system_settings', {
        key: { type: Sequelize.STRING, primaryKey: true },
        value: { type: Sequelize.JSONB },
        createdAt: { type: Sequelize.DATE },
        updatedAt: { type: Sequelize.DATE },
      });
    }
  },

  async down(queryInterface) {
    await queryInterface.dropTable('system_settings');
    await queryInterface.dropTable('menu_items');
    const q = queryInterface.sequelize;
    await q.query(`ALTER TABLE roles DROP COLUMN IF EXISTS is_system;`);
    await q.query(`ALTER TABLE roles DROP COLUMN IF EXISTS permissions;`);
    await q.query(`ALTER TABLE roles DROP COLUMN IF EXISTS description;`);
  },
};
