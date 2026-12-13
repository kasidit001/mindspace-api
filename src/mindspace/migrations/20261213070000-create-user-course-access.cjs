'use strict';

/**
 * Creates user_course_access — which users may open a restricted course.
 * A course with no rows here stays open to everyone, so applying this migration
 * changes nothing until a SYSTEM_ADMIN assigns a course to someone.
 * Mirrors src/models/UserCourseAccess.ts.
 *
 * Idempotent on purpose: the API calls sequelize.sync() at startup, so the table may
 * already exist (created from the model) by the time this runs. Either way the
 * cascading foreign keys and the unique pair end up in place.
 */
module.exports = {
  async up(queryInterface, Sequelize) {
    const tables = await queryInterface.showAllTables();
    if (!tables.includes('user_course_access')) {
      await queryInterface.createTable('user_course_access', {
        id: { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
        user_id: { type: Sequelize.UUID, allowNull: false },
        course_id: { type: Sequelize.UUID, allowNull: false },
        createdAt: { type: Sequelize.DATE },
        updatedAt: { type: Sequelize.DATE },
      });
    }

    // Rows whose user or course is already gone can't satisfy the keys below.
    await queryInterface.sequelize.query(
      `DELETE FROM user_course_access
        WHERE user_id NOT IN (SELECT id FROM users) OR course_id NOT IN (SELECT id FROM courses);`
    );

    await queryInterface.sequelize.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'user_course_access_user_id_fkey') THEN
          ALTER TABLE user_course_access ADD CONSTRAINT user_course_access_user_id_fkey
            FOREIGN KEY (user_id) REFERENCES users(id) ON UPDATE CASCADE ON DELETE CASCADE;
        END IF;
        IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'user_course_access_course_id_fkey') THEN
          ALTER TABLE user_course_access ADD CONSTRAINT user_course_access_course_id_fkey
            FOREIGN KEY (course_id) REFERENCES courses(id) ON UPDATE CASCADE ON DELETE CASCADE;
        END IF;
        IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'user_course_access_user_id_course_id_unique') THEN
          ALTER TABLE user_course_access ADD CONSTRAINT user_course_access_user_id_course_id_unique
            UNIQUE (user_id, course_id);
        END IF;
      END $$;
    `);
    await queryInterface.sequelize.query(
      'CREATE INDEX IF NOT EXISTS user_course_access_course_id ON user_course_access (course_id);'
    );
  },

  async down(queryInterface) {
    await queryInterface.dropTable('user_course_access');
  },
};
