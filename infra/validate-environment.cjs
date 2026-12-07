module.exports = function validateEnvironment(config) {
  for (const project of config.projects) {
    let url;
    try {
      url = new URL(project.use.baseURL);
    } catch {
      throw new Error('Missing or invalid FOODRUSH_TEST_URL. From the project folder, run npm.cmd test or npm.cmd run test:parallel. These commands start the isolated FoodRush environment and set its URL.');
    }
    if (!['http:', 'https:'].includes(url.protocol)) {
      throw new Error('FOODRUSH_TEST_URL must be an HTTP or HTTPS URL.');
    }
  }
};
