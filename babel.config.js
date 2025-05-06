module.exports = function (api) {
    api.cache(true);
    return {
        presets: ['babel-preset-expo'],
        plugins: [
            // Required for expo-router
            'expo-router/babel',
            // Add support for TypeScript decorators
            ['@babel/plugin-proposal-decorators', { legacy: true }],
        ],
    };
};