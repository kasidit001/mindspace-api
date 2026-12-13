'use strict';

/**
 * roles.id: UUID -> integer identity (1 SYSTEM_ADMIN, 2 USER, then custom roles by creation
 * date), and users.role_id follows. Roles are looked up by name everywhere, so only the key
 * type changes. Idempotent: a database created from the current model already has integers.
 */
module.exports = {
  async up(queryInterface) {
    const { sequelize } = queryInterface;
    const [[col]] = await sequelize.query(
      `SELECT data_type FROM information_schema.columns WHERE table_name = 'roles' AND column_name = 'id'`
    );
    if (!col || col.data_type === 'integer') return;

    await sequelize.transaction(async (transaction) => {
      const run = (sql) => sequelize.query(sql, { transaction });

      await run(`ALTER TABLE roles ADD COLUMN new_id INTEGER`);
      await run(`
        UPDATE roles r SET new_id = n.rn
          FROM (SELECT id, ROW_NUMBER() OVER (
                  ORDER BY CASE name WHEN 'SYSTEM_ADMIN' THEN 0 WHEN 'USER' THEN 1 ELSE 2 END, "createdAt", name
                ) AS rn FROM roles) n
         WHERE r.id = n.id`);

      await run(`ALTER TABLE users ADD COLUMN new_role_id INTEGER`);
      await run(`UPDATE users u SET new_role_id = r.new_id FROM roles r WHERE r.id = u.role_id`);

      await run(`ALTER TABLE users DROP CONSTRAINT IF EXISTS users_role_id_fkey`);
      await run(`ALTER TABLE users DROP COLUMN role_id`);
      await run(`ALTER TABLE users RENAME COLUMN new_role_id TO role_id`);
      await run(`ALTER TABLE users ALTER COLUMN role_id SET NOT NULL`);

      await run(`ALTER TABLE roles DROP CONSTRAINT roles_pkey`);
      await run(`ALTER TABLE roles DROP COLUMN id`);
      await run(`ALTER TABLE roles RENAME COLUMN new_id TO id`);
      await run(`ALTER TABLE roles ALTER COLUMN id SET NOT NULL`);
      await run(`ALTER TABLE roles ADD PRIMARY KEY (id)`);
      await run(`CREATE SEQUENCE IF NOT EXISTS roles_id_seq OWNED BY roles.id`);
      await run(`SELECT setval('roles_id_seq', (SELECT COALESCE(MAX(id), 0) + 1 FROM roles), false)`);
      await run(`ALTER TABLE roles ALTER COLUMN id SET DEFAULT nextval('roles_id_seq')`);

      await run(`ALTER TABLE users ADD CONSTRAINT users_role_id_fkey FOREIGN KEY (role_id) REFERENCES roles (id) ON UPDATE CASCADE ON DELETE RESTRICT`);
    });
  },

  async down() {
    throw new Error('Irreversible: the original UUIDs are not kept. Restore from a backup to go back.');
  },
};
