async function ensureUserAuthColumns(sequelize) {
  const queryInterface = sequelize.getQueryInterface();
  const userTable = await queryInterface.describeTable("users");

  if (!userTable.password_hash) {
    await queryInterface.addColumn("users", "password_hash", {
      type: "VARCHAR(255)",
      allowNull: true
    });
  }

  if (!userTable.refresh_token) {
    await queryInterface.addColumn("users", "refresh_token", {
      type: "VARCHAR(255)",
      allowNull: true
    });
  }
}

async function prepareSchema(sequelize) {
  await sequelize.sync();
  await ensureUserAuthColumns(sequelize);
}

module.exports = prepareSchema;
