require("dotenv").config();
const bcrypt = require("bcryptjs");
const { sequelize, User, TaskGroup, Task } = require("../models");
const prepareSchema = require("../utils/prepareSchema");

async function seed() {
  await sequelize.authenticate();
  await prepareSchema(sequelize);
  const defaultPasswordHash = await bcrypt.hash("password123", 10);

  const [user1] = await User.findOrCreate({
    where: { email: "ilia@taskflow.app" },
    defaults: {
      name: "Ilias Ismailov",
      role: "admin",
      passwordHash: defaultPasswordHash
    }
  });

  const [user2] = await User.findOrCreate({
    where: { email: "nazar@taskflow.app" },
    defaults: {
      name: "Nazar Hrytsenko",
      role: "user",
      passwordHash: defaultPasswordHash
    }
  });

  if (!user1.passwordHash) {
    await user1.update({ passwordHash: defaultPasswordHash });
  }

  if (!user2.passwordHash) {
    await user2.update({ passwordHash: defaultPasswordHash });
  }

  const [support] = await TaskGroup.findOrCreate({
    where: { name: "Support" },
    defaults: { description: "Incoming support and service requests" }
  });

  const [planning] = await TaskGroup.findOrCreate({
    where: { name: "Planning" },
    defaults: { description: "Planning and architecture tasks" }
  });

  await Task.findOrCreate({
    where: { title: "Prepare Node.js lab notes" },
    defaults: {
      description: "Create a concise set of notes for Node.js routes and setup.",
      status: "Open",
      priority: "High",
      attachmentUrl: "/files/nodejs-lab-notes.pdf",
      user_id: user1.id,
      task_group_id: support.id
    }
  });

  await Task.findOrCreate({
    where: { title: "Create ER diagram for TaskFlow" },
    defaults: {
      description: "Model task, user and group relations for the system.",
      status: "In Progress",
      priority: "Medium",
      attachmentUrl: "/files/taskflow-er-diagram.png",
      user_id: user2.id,
      task_group_id: planning.id
    }
  });

  console.log("TaskFlow database seeded successfully");
  await sequelize.close();
}

seed().catch(async (error) => {
  console.error("Seeding failed:", error.message);
  try {
    await sequelize.close();
  } catch {}
  process.exit(1);
});
