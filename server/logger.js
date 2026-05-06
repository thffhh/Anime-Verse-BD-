const Log = require('./models/Log');

const createLog = async (actionType, userId, data) => {
  try {
    const log = new Log({ actionType, userId, data });
    await log.save();
  } catch (error) {
    console.error('Error creating log:', error);
  }
};

module.exports = { createLog };
