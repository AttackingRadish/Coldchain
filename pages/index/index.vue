<template>
	<view class="container">
		<view class="user-info">
			<image class="avatar" src="/static/logo.png"></image>
			<view class="user-details">
				<text class="username">{{userInfo.nickname || userInfo.username}}</text>
				<text class="welcome">欢迎使用冷链管理系统</text>
			</view>
		</view>
		
		<view class="menu-list">
			<view class="menu-item" @click="goToProfile">
				<text class="menu-icon">👤</text>
				<text class="menu-text">个人信息</text>
				<text class="menu-arrow">></text>
			</view>
			
			<view class="menu-item" @click="goToSettings">
				<text class="menu-icon">⚙️</text>
				<text class="menu-text">系统设置</text>
				<text class="menu-arrow">></text>
			</view>
			
			<view class="menu-item" @click="handleLogout">
				<text class="menu-icon">🚪</text>
				<text class="menu-text">退出登录</text>
				<text class="menu-arrow">></text>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				userInfo: {}
			}
		},
		
		onLoad() {
			this.getUserInfo()
		},
		
		methods: {
			getUserInfo() {
				const userInfo = uni.getStorageSync('userInfo')
				if (userInfo) {
					this.userInfo = userInfo
				}
			},
			
			async handleLogout() {
				uni.showModal({
					title: '提示',
					content: '确定要退出登录吗？',
					success: async (res) => {
						if (res.confirm) {
							try {
								const token = uni.getStorageSync('uni_id_token')
								await uniCloud.callFunction({
									name: 'user',
									data: {
										action: 'logout',
										uniIdToken: token
									}
								})
							} catch (error) {
								console.error('登出失败:', error)
							}
							
							// 清除本地存储
							uni.removeStorageSync('uni_id_token')
							uni.removeStorageSync('userInfo')
							
							// 跳转到登录页
							uni.redirectTo({
								url: '/pages/login/login'
							})
						}
					}
				})
			},
			
			goToProfile() {
				uni.showToast({
					title: '个人信息功能开发中',
					icon: 'none'
				})
			},
			
			goToSettings() {
				uni.showToast({
					title: '系统设置功能开发中',
					icon: 'none'
				})
			}
		}
	}
</script>

<style scoped>
	.container {
		min-height: 100vh;
		background: #f5f5f5;
		padding: 30rpx;
	}
	
	.user-info {
		display: flex;
		align-items: center;
		background: #fff;
		border-radius: 20rpx;
		padding: 40rpx;
		margin-bottom: 30rpx;
		box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
	}
	
	.avatar {
		width: 120rpx;
		height: 120rpx;
		border-radius: 50%;
		margin-right: 30rpx;
	}
	
	.user-details {
		display: flex;
		flex-direction: column;
	}
	
	.username {
		font-size: 36rpx;
		font-weight: bold;
		color: #333;
		margin-bottom: 10rpx;
	}
	
	.welcome {
		font-size: 28rpx;
		color: #666;
	}
	
	.menu-list {
		background: #fff;
		border-radius: 20rpx;
		overflow: hidden;
		box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
	}
	
	.menu-item {
		display: flex;
		align-items: center;
		padding: 30rpx;
		border-bottom: 1rpx solid #f0f0f0;
	}
	
	.menu-item:last-child {
		border-bottom: none;
	}
	
	.menu-item:active {
		background: #f8f9fa;
	}
	
	.menu-icon {
		font-size: 40rpx;
		margin-right: 20rpx;
	}
	
	.menu-text {
		flex: 1;
		font-size: 32rpx;
		color: #333;
	}
	
	.menu-arrow {
		font-size: 28rpx;
		color: #999;
	}
</style>
