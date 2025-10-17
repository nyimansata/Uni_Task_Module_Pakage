const add = require("./modules/add");
const logger = require("./modules/logger");
const userStore = require("./modules/user");

async function index() {
  logger.info("Application starting...");

  const sum = add(4, 7);
  logger.info(`math results -> sum: ${sum}`);

  const u1 = userStore.createUser("Alice", "alice@example.com");
  logger.info("Created one user");
}

index().catch((err) => {
  console.error("Unhandled error: " + ((err && err.stack) || err));
  process.exit(1);
});
