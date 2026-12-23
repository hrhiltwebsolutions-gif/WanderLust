
const profanity = require("profanity-hindi");

// Add private custom words / Bhojpuri slang / names from .env (never pushed to GitHub)
if (process.env.BLOCKED_NAMES) {
  const customWords = process.env.BLOCKED_NAMES.split(",").map((w) => w.trim());
  profanity.addWords(customWords);
}

module.exports.checkCleanContent = (value, helpers) => {
  if (typeof value === "string" && profanity.isMessageDirty(value)) {
    return helpers.error("string.inappropriate");
  }
  return value;
};