'use strict';

/**
 * Google sign-in: a Google-only account has no password, so password_hash
 * becomes nullable, and google_sub (Google's stable account id) identifies it.
 * Existing password accounts are unchanged; the first Google sign-in with a
 * matching verified email links google_sub onto the existing row.
 */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.changeColumn('users', 'password_hash', {
      type: Sequelize.STRING,
      allowNull: true,
    });
    await queryInterface.addColumn('users', 'google_sub', {
      type: Sequelize.STRING,
      allowNull: true,
      unique: true,
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('users', 'google_sub');
    // Google-only accounts have no hash and cannot satisfy NOT NULL: drop them first.
    await queryInterface.sequelize.query('DELETE FROM users WHERE password_hash IS NULL;');
    await queryInterface.changeColumn('users', 'password_hash', {
      type: Sequelize.STRING,
      allowNull: false,
    });
  },
};
