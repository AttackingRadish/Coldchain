// 数据库初始化脚本
// 在HBuilderX中右键此文件选择"上传数据库schema"来创建数据库集合

// 创建uni-id-users集合
const createUniIdUsersCollection = async () => {
  try {
    // 检查集合是否存在
    const collections = await db.listCollections()
    const exists = collections.some(col => col.name === 'uni-id-users')
    
    if (!exists) {
      // 创建集合
      await db.createCollection('uni-id-users')
      console.log('uni-id-users集合创建成功')
    } else {
      console.log('uni-id-users集合已存在')
    }
  } catch (error) {
    console.error('创建uni-id-users集合失败:', error)
  }
}

// 执行初始化
createUniIdUsersCollection()