const serverless = require('serverless-http');
const app = require('./app');

/**
 * @type {import('@types/aws-lambda').APIGatewayProxyHandler}
 */
exports.handler = serverless(app);
