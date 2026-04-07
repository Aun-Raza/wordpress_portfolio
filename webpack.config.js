const defaultConfig = require('@wordpress/scripts/config/webpack.config');

module.exports = {
  ...defaultConfig,
  entry: async () => {
    // 1. Get all the custom blocks wp-scripts automatically found
    const entryPoints = await defaultConfig.entry();

    // 2. Add your global index.js back into the build queue
    return {
      ...entryPoints,
      index: './src/index.js',
    };
  },
};
