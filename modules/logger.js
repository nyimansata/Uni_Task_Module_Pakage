function info(msg) {
  console.log(`[INFO] ${new Date().toISOString()} - ${msg}`);
}

module.exports = { info };
