const consts = {
    HttpCode: {
        E200: 200,  // OK
        E400: 400,  // Bad request: wrong format
        E401: 401,  // Unauthorized: user need auth
        E403: 403,  // Forbidden: role need auth
        E404: 404,  // Not Found: route not found
        E500: 500,  // General Error: Not catched by above
        E503: 503,  // Server Unavailable: server is down
        E504: 504,  // Gateway Timeout: server didn't receive upstream server respond
    },
    ResultStr: {
        OK: "success"
    },
    URL: {
        mongodbServer: "clawclaws-beta.m04xbln.mongodb.net/Claclaws",
        mongodbPrefix: "mongodb+srv://",
    },
    S3: {
        regin: {
            CA_CENTRAL_1: 'ca-central-1',
        },
        bucket: {
            prizeBucket: "claclaws"
        }
    },
}

module.exports = consts
