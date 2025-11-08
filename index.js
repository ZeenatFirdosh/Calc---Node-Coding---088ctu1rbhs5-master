function logInfo(message) {
  console.log(`${new Date().toISOString()} | INFO | ${message}`);

}

function logWarning(message) {
  console.log(`${new Date().toISOString()} | WARNING | ${message}`);

}

function logError(message) {
  console.log(`${new Date().toISOString()} | ERROR | ${message}`);

}

logInfo("This is an info message");
logWarning("This is a warning message");
logError("This is an error message");

module.exports = {
  logInfo,
  logWarning,
  logError,
};
