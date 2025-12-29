'use strict';

// 引入uni-id-common模块
const uniID = require('uni-id-common')

exports.main = async (event, context) => {
  console.log('用户云函数被调用，事件:', JSON.stringify(event))
  
  try {
    // 初始化uniID实例
    const uniId = uniID.createInstance({
      context
    })
    
    const { action, params } = event
    
    if (!action) {
      return {
        code: 400,
        message: '缺少action参数'
      }
    }
    
    switch (action) {
      case 'register':
        // 用户注册
        if (!params || !params.username || !params.password) {
          return {
            code: 400,
            message: '用户名和密码不能为空'
          }
        }
        
        const registerResult = await uniId.register({
          username: params.username,
          password: params.password,
          nickname: params.nickname || params.username
        })
        
        console.log('注册结果:', registerResult)
        return registerResult
        
      case 'login':
        // 用户登录
        if (!params || !params.username || !params.password) {
          return {
            code: 400,
            message: '用户名和密码不能为空'
          }
        }
        
        const loginResult = await uniId.login({
          username: params.username,
          password: params.password
        })
        
        console.log('登录结果:', loginResult)
        return loginResult
        
      case 'logout':
        // 用户登出
        if (!event.uniIdToken) {
          return {
            code: 400,
            message: '缺少token参数'
          }
        }
        
        const logoutResult = await uniId.logout(event.uniIdToken)
        console.log('登出结果:', logoutResult)
        return logoutResult
        
      case 'checkToken':
        // 检查token有效性
        if (!event.uniIdToken) {
          return {
            code: 400,
            message: '缺少token参数'
          }
        }
        
        const checkTokenResult = await uniId.checkToken(event.uniIdToken)
        console.log('Token检查结果:', checkTokenResult)
        return checkTokenResult
        
      case 'updatePassword':
        // 修改密码
        if (!context.uid) {
          return {
            code: 401,
            message: '用户未登录'
          }
        }
        
        if (!params || !params.oldPassword || !params.newPassword) {
          return {
            code: 400,
            message: '旧密码和新密码不能为空'
          }
        }
        
        const updatePwdResult = await uniId.updatePwd({
          uid: context.uid,
          oldPassword: params.oldPassword,
          newPassword: params.newPassword
        })
        
        console.log('修改密码结果:', updatePwdResult)
        return updatePwdResult
        
      default:
        return {
          code: 404,
          message: '未知的操作类型: ' + action
        }
    }
  } catch (error) {
    console.error('云函数执行错误:', error)
    return {
      code: error.code || 500,
      message: error.message || '服务器内部错误'
    }
  }
}