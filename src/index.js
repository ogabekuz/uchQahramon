import { config } from 'dotenv';
config();

import { sequelize, connectDB } from './src/config/database.js';
import { bot } from './src/bot/bot.js';

async function start() {
  try {
    await connectDB();
    await sequelize.sync({ alter: true }); // For dev, use migrations in production
    bot.launch();
    console.log('Bot launched');
  } catch (error) {
    console.error('Error starting bot:', error);
    process.exit(1);
  }
}

start();

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));