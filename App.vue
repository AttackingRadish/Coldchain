<script>
	export default {
		onLaunch: function() {
			console.log('App Launch')
			this.checkLoginStatus()
		},
		onShow: function() {
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		},
		
		methods: {
			async checkLoginStatus() {
				const token = uni.getStorageSync('uni_id_token')
				const userInfo = uni.getStorageSync('userInfo')
				
				if (token && userInfo) {
					try {
						const result = await uniCloud.callFunction({
							name: 'user',
							data: {
								action: 'checkToken',
								uniIdToken: token
							}
						})
						
						if (result.result.code === 0) {
							// token有效，直接进入首页
							uni.switchTab({
								url: '/pages/index/index'
							})
						} else {
							// token无效，清除存储并跳转到登录页
							this.clearUserInfo()
							uni.redirectTo({
								url: '/pages/login/login'
							})
						}
					} catch (error) {
						// 网络错误，清除存储并跳转到登录页
						this.clearUserInfo()
						uni.redirectTo({
							url: '/pages/login/login'
						})
					}
				} else {
					// 没有token，跳转到登录页
					uni.redirectTo({
						url: '/pages/login/login'
					})
				}
			},
			
			clearUserInfo() {
				uni.removeStorageSync('uni_id_token')
				uni.removeStorageSync('userInfo')
			}
		}
	}
</script>

<style>
	/*每个页面公共css */
</style>
