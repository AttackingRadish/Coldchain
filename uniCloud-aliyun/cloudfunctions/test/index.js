'use strict';

exports.main = async (event, context) => {
  console.log('测试云函数被调用，事件:', JSON.stringify(event))
  
  try {
    return {
      code: 0,
      message: '云函数测试成功',
      data: {
        event: event,
        timestamp: Date.now(),
        env: process.env.NODE_ENV || 'development'
      }
    }
  } catch (error) {
    console.error('测试云函数错误:', error)
    return {
      code: 500,
      message: '测试云函数执行失败: ' + error.message
    }
  }
}