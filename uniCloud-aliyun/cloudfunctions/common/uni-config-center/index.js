'use strict';

const configCenter = {
  getConfig: function(space = 'uni-id') {
    try {
      const config = require('./' + space + '/config.json')
      return config
    } catch (e) {
      console.error('读取配置文件失败:', e)
      return {}
    }
  }
}

module.exports = configCenter
