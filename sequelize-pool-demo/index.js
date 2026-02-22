const { Sequelize } = require("sequelize");

/**
 * SEQUELIZE WITH SMALL POOL
 */
const sequelize = new Sequelize("testdb", "postgres", "Sarvadhi@2025", {
  host: "localhost",
  dialect: "postgres",
  pool: {
    max: 2,
    min: 0,
    acquire: 10000, // 10 sec wait limit
    idle: 2000
  },
  logging: false
});

/**
 * RANDOM UTILITY
 */
function random(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * FAKE DB TASK
 */
async function fakeDbTask(taskNumber) {
  const workTime = random(2000, 6000); // 2–6 seconds
  const startTime = Date.now();

  console.log(
    `🟡 Task ${taskNumber} requesting DB (work time ${workTime}ms)`
  );

  try {
    await sequelize.query(`SELECT pg_sleep(${workTime / 1000})`);

    const totalTime = Date.now() - startTime;
    console.log(`🟢 Task ${taskNumber} finished in ${totalTime}ms`);
  } catch (error) {
    const waitedTime = Date.now() - startTime;

    if (error.name === "SequelizeConnectionAcquireTimeoutError") {
      console.error(
        `🔴 Task ${taskNumber} TIMED OUT after waiting ${waitedTime}ms (DB pool full)`
      );
    } else {
      console.error(
        `❌ Task ${taskNumber} failed after ${waitedTime}ms`,
        error.message
      );
    }
  }
}

/**
 * RUN TASKS WITH STAGGERED START
 */
async function runTasks() {
  await sequelize.authenticate();
  console.log("✅ Database connected\n");

  for (let i = 1; i <= 50; i++) {
    const delay = random(500, 2000);

    setTimeout(() => {
      fakeDbTask(i);
    }, delay * i);
  }
}

runTasks();
