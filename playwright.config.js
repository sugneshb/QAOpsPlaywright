// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests', //which testcase should run
  timeout:30*1000, //explicitly want to change the timeout
  expect:{
    timeout:30*1000, //explicitly want to change the timeout of assertion
  },
  reporter:'html',//report generation
  use: {
    
    browserName:'chromium', //which browser it will run
    headless:true, //it will run headed mode
    screenshot:'on',
    trace:'retain-on-failure',//on only for all nnow only on failure
  },
});

