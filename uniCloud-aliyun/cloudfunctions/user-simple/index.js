'use strict';

const db = uniCloud.database()

exports.main = async (event, context) => {
  console.log('简化版用户云函数被调用，事件:', JSON.stringify(event))
  
  try {
    const { action, params } = event
    
    if (!action) {
      return {
        code: 400,
        message: '缺少action参数'
      }
    }
    
    switch (action) {
      case 'test':
        // 测试云函数连接
        return {
          code: 0,
          message: '用户云函数连接测试成功',
          data: {
            timestamp: Date.now(),
            action: 'test'
          }
        }
        
      case 'register':
        // 简化版用户注册
        if (!params || !params.username || !params.password) {
          return {
            code: 400,
            message: '用户名和密码不能为空'
          }
        }
        
        // 检查用户名是否已存在
        const existingUser = await db.collection('uni-id-users').where({
          username: params.username
        }).get()
        
        if (existingUser.data.length > 0) {
          return {
            code: 10001,
            message: '用户名已存在'
          }
        }
        
        // 创建用户记录
        const userData = {
          username: params.username,
          password: params.password, // 注意：实际应用中应该加密存储
          nickname: params.nickname || params.username,
          status: 0,
          register_date: Date.now(),
          role: ['user']
        }
        
        const result = await db.collection('uni-id-users').add(userData)
        
        return {
          code: 0,
          message: '注册成功',
          data: {
            uid: result.id,
            username: params.username
          }
        }
        
      case 'login':
        // 简化版用户登录
        if (!params || !params.username || !params.password) {
          return {
            code: 400,
            message: '用户名和密码不能为空'
          }
        }
        
        // 查询用户
        const user = await db.collection('uni-id-users').where({
          username: params.username,
          password: params.password,
          status: 0
        }).get()
        
        if (user.data.length === 0) {
          return {
            code: 10002,
            message: '用户名或密码错误'
          }
        }
        
        const userInfo = user.data[0]
        
        // 生成简单的token（实际应用中应该使用更安全的token生成方式）
        const token = Buffer.from(`${userInfo._id}:${Date.now()}`).toString('base64')
        
        // 更新最后登录时间
        await db.collection('uni-id-users').doc(userInfo._id).update({
          last_login_date: Date.now()
        })
        
        return {
          code: 0,
          message: '登录成功',
          data: {
            token: token,
            userInfo: {
              uid: userInfo._id,
              username: userInfo.username,
              nickname: userInfo.nickname
            }
          }
        }
        
      default:
        return {
          code: 404,
          message: '未知的操作类型: ' + action
        }
    }
  } catch (error) {
    console.error('简化版用户云函数错误:', error)
    return {
      code: 500,
      message: '服务器内部错误: ' + error.message
    }
  }
}