<template>
	<view class="login-container">
		<view class="header">
			<image class="logo" src="/static/logo.png"></image>
			<text class="title">冷链管理系统</text>
		</view>
		
		<view class="form-container">
			<view class="input-group">
				<view class="input-item">
					<text class="label">用户名</text>
					<input 
						class="input" 
						v-model="form.username" 
						placeholder="请输入用户名"
						placeholder-class="placeholder"
					/>
				</view>
				
				<view class="input-item">
					<text class="label">密码</text>
					<view class="password-wrapper">
						<input 
							class="input" 
							v-model="form.password" 
							:password="!showPassword"
							placeholder="请输入密码"
							placeholder-class="placeholder"
							@input="handlePasswordInput"
							@blur="handlePasswordBlur"
						/>
						<text class="eye-icon" @click="togglePassword">
							{{ showPassword ? '👁️' : '👁️‍🗨️' }}
						</text>
					</view>
				</view>
			</view>
			
			<button class="login-btn" @click="handleLogin" :loading="loading">登录</button>
			
			<view class="footer">
				<text class="register-text">还没有账号？</text>
				<text class="register-link" @click="goToRegister">立即注册</text>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				form: {
					username: '',
					password: ''
				},
				loading: false,
				showPassword: false
			}
		},
		
		methods: {
			togglePassword() {
				this.showPassword = !this.showPassword
			},
			
			handlePasswordInput(e) {
				const value = e.detail.value.replace(/\s/g, '')
				setTimeout(() => {
					this.form.password = value
				}, 0)
			},
			
			handlePasswordBlur() {
				this.form.password = this.form.password.replace(/\s/g, '')
			},
			
			async handleLogin() {
				if (!this.form.username || !this.form.password) {
					uni.showToast({
						title: '请输入用户名和密码',
						icon: 'none'
					})
					return
				}
				
				this.form.username = this.form.username.trim()
				this.form.password = this.form.password.replace(/\s/g, '')
				
				if (!this.form.username || !this.form.password) {
					uni.showToast({
						title: '用户名或密码不能为空格',
						icon: 'none'
					})
					return
				}
				
				this.loading = true
				
				try {
					const result = await uniCloud.callFunction({
						name: 'user-simple',
						data: {
							action: 'login',
							params: this.form
						}
					})
					
					if (result.result.code === 0) {
						// 登录成功
						uni.setStorageSync('uni_id_token', result.result.token)
						uni.setStorageSync('userInfo', result.result.userInfo)
						
						uni.showToast({
							title: '登录成功',
							icon: 'success'
						})
						
						setTimeout(() => {
							uni.reLaunch({
								url: '/pages/index/index'
							})
						}, 1500)
					} else {
						uni.showToast({
							title: result.result.message || '登录失败',
							icon: 'none'
						})
					}
				} catch (error) {
					uni.showToast({
						title: '网络错误，请重试',
						icon: 'none'
					})
				} finally {
					this.loading = false
				}
			},
			
			goToRegister() {
				uni.navigateTo({
					url: '/pages/register/register'
				})
			}
		}
	}
</script>

<style scoped>
	.login-container {
		display: flex;
		flex-direction: column;
		align-items: center;
		min-height: 100vh;
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		padding: 40rpx;
	}
	
	.header {
		display: flex;
		flex-direction: column;
		align-items: center;
		margin-top: 120rpx;
		margin-bottom: 80rpx;
	}
	
	.logo {
		width: 120rpx;
		height: 120rpx;
		border-radius: 20rpx;
		margin-bottom: 30rpx;
	}
	
	.title {
		font-size: 48rpx;
		font-weight: bold;
		color: #fff;
	}
	
	.form-container {
		width: 100%;
		max-width: 600rpx;
		background: #fff;
		border-radius: 20rpx;
		padding: 60rpx 40rpx;
		box-shadow: 0 10rpx 30rpx rgba(0, 0, 0, 0.1);
	}
	
	.input-group {
		margin-bottom: 60rpx;
	}
	
	.input-item {
		margin-bottom: 40rpx;
	}
	
	.label {
		display: block;
		font-size: 32rpx;
		color: #333;
		margin-bottom: 20rpx;
		font-weight: 500;
	}
	
	.input {
		width: 100%;
		height: 80rpx;
		border: 2rpx solid #e0e0e0;
		border-radius: 12rpx;
		padding: 0 24rpx;
		font-size: 28rpx;
		background: #f8f9fa;
		transition: border-color 0.3s;
	}
	
	.input:focus {
		border-color: #667eea;
		background: #fff;
	}
	
	.placeholder {
		color: #999;
		font-size: 28rpx;
	}
	
	.login-btn {
		width: 100%;
		height: 88rpx;
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		color: #fff;
		border-radius: 12rpx;
		font-size: 32rpx;
		font-weight: 500;
		border: none;
		margin-bottom: 40rpx;
	}
	
	.login-btn:active {
		opacity: 0.8;
	}
	
	.footer {
		text-align: center;
	}
	
	.register-text {
		font-size: 28rpx;
		color: #666;
	}
	
	.register-link {
		font-size: 28rpx;
		color: #667eea;
		margin-left: 10rpx;
	}
	
	.register-link:active {
		opacity: 0.8;
	}
</style>