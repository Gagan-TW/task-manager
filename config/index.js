const config = {
    port: process.env.PORT || 3000,
    node_env: process.env.NODE_ENV || 'development',
    isDev : process.env.NODE_ENV === 'development',
};

module.exports = config;