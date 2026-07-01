import dotenv from "dotenv";

dotenv.config();

const config = {
  PORT: process.env.PORT || 3000,

  ACCESS_TOKEN: process.env.ACCESS_TOKEN,

  NOTIFICATION_API: process.env.NOTIFICATION_API,

  LOG_API_URL: process.env.LOG_API_URL,
};

export default config;