<template>
	<view class="register-container">
		<view class="header">
			<image class="logo" src="/static/logo.png"></image>
			<text class="title">用户注册</text>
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
					<text class="label">昵称</text>
					<input 
						class="input" 
						v-model="form.nickname" 
						placeholder="请输入昵称"
						placeholder-class="placeholder"
					/>
				</view>
				
				<view class="input-item">
					<text class="label">密码</text>
					<input 
						class="input" 
						v-model="form.password" 
						password 
						placeholder="请输入密码"
						placeholder-class="placeholder"
						@input="handlePasswordInput"
						@blur="handlePasswordBlur"
					/>
				</view>
				
				<view class="input-item">
					<text class="label">确认密码</text>
					<input 
						class="input" 
						v-model="form.confirmPassword" 
						password 
						placeholder="请再次输入密码"
						placeholder-class="placeholder"
						@input="handleConfirmPasswordInput"
						@blur="handleConfirmPasswordBlur"
					/>
				</view>
			</view>
			
			<button class="register-btn" @click="handleRegister" :loading="loading">注册</button>
			
			<view class="footer">
				<text class="login-text">已有账号？</text>
				<text class="login-link" @click="goToLogin">立即登录</text>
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
					nickname: '',
					password: '',
					confirmPassword: ''
				},
				loading: false
			}
		},
		
		methods: {
			handlePasswordInput(e) {
				const value = e.detail.value.replace(/\s/g, '')
				setTimeout(() => {
					this.form.password = value
				}, 0)
			},
			
			handlePasswordBlur() {
				this.form.password = this.form.password.replace(/\s/g, '')
			},
			
			handleConfirmPasswordInput(e) {
				const value = e.detail.value.replace(/\s/g, '')
				setTimeout(() => {
					this.form.confirmPassword = value
				}, 0)
			},
			
			handleConfirmPasswordBlur() {
				this.form.confirmPassword = this.form.confirmPassword.replace(/\s/g, '')
			},
			
			async handleRegister() {
				if (!this.form.username || !this.form.password || !this.form.confirmPassword) {
					uni.showToast({
						title: '请填写完整信息',
						icon: 'none'
					})
					return
				}
				
				this.form.username = this.form.username.trim()
				this.form.nickname = this.form.nickname.trim()
				this.form.password = this.form.password.replace(/\s/g, '')
				this.form.confirmPassword = this.form.confirmPassword.replace(/\s/g, '')
				
				if (!this.form.username || !this.form.password || !this.form.confirmPassword) {
					uni.showToast({
						title: '用户名或密码不能为空格',
						icon: 'none'
					})
					return
				}
				
				if (this.form.password !== this.form.confirmPassword) {
					uni.showToast({
						title: '两次输入的密码不一致',
						icon: 'none'
					})
					return
				}
				
				if (this.form.password.length < 6) {
					uni.showToast({
						title: '密码长度不能少于6位',
						icon: 'none'
					})
					return
				}
				
				this.loading = true
				
				try {
					const result = await uniCloud.callFunction({
						name: 'user-simple',
						data: {
							action: 'register',
							params: {
								username: this.form.username,
								password: this.form.password,
								nickname: this.form.nickname || this.form.username
							}
						}
					})
					
					if (result.result.code === 0) {
						uni.showToast({
							title: '注册成功',
							icon: 'success'
						})
						
						setTimeout(() => {
							uni.navigateBack()
						}, 1500)
					} else {
						uni.showToast({
							title: result.result.message || '注册失败',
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
			
			goToLogin() {
				uni.navigateBack()
			}
		}
	}
</script>

<style scoped>
	.register-container {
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
		margin-top: 80rpx;
		margin-bottom: 60rpx;
	}
	
	.logo {
		width: 100rpx;
		height: 100rpx;
		border-radius: 20rpx;
		margin-bottom: 30rpx;
	}
	
	.title {
		font-size: 40rpx;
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
	
	.register-btn {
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
	
	.register-btn:active {
		opacity: 0.8;
	}
	
	.footer {
		text-align: center;
	}
	
	.login-text {
		font-size: 28rpx;
		color: #666;
	}
	
	.login-link {
		font-size: 28rpx;
		color: #667eea;
		margin-left: 10rpx;
	}
	
	.login-link:active {
		opacity: 0.8;
	}
</style>