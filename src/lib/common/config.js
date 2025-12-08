const devTempServer = {
  GDM: {
    ip: '192.168.14.239',
    port: '8080',
  },
  KWJ: {
    ip: '192.168.15.240',
    port: '8081',
  },
  DEV: {
    ip: '192.168.50.111',
    port: '80',
  },
  LOCAL: {
    ip: 'localhost',
    port: '8080',
  },
}

const loggingServer = {
  ip: '0.0.0.0',
  port: '0000',
}

const useServer = 'DEV'

export const API_URL =
  'http://' +
  devTempServer[useServer].ip +
  ':' +
  devTempServer[useServer].port +
  '/apiServer'
export const LOGGING_URL =
  'http://' + loggingServer.ip + ':' + loggingServer.port
