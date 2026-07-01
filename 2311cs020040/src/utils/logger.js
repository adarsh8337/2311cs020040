import axios from "axios";
import config from "../config/config.js";

/**
 * Send logs to the evaluation logging service.
 *
 * @param {string} level - info | warn | error
 * @param {string} packageName - server | controller | service | route
 * @param {string} message - Log message
 */
async function logger(level, packageName, message) {
  try {
    const logData = {
      stack: "backend",
      level,
      package: packageName,
      message,
    };

    const response = await axios.post(
      config.LOG_API_URL,
      logData,
      {
        headers: {
          Authorization: `Bearer ${config.ACCESS_TOKEN}`,
          "Content-Type": "application/json",
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error("Logger Error:");

    if (error.response) {
      console.error(error.response.data);
    } else {
      console.error(error.message);
    }
  }
}

export default logger;