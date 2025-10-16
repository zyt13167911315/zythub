<template>
	<view class="yellow-white">

		<!--详情-->
		<view class="bg-white margin-xs circle-corner">
			<view class="cu-bar">
				<view class="padding-lr">
					<view>{{orderInfo.speedDate}} {{orderInfo.speedTime}}发车</view>
					<view class="text-sm text-gray">{{orderInfo.startRegion}} - {{orderInfo.endRegion}}</view>
				</view>
			</view>
			<view class="cu-bar top-line min-height35">
				<view class="padding-lr">
					<text class="cuIcon-edit"></text>
					<text class="padding-lr-xs text-sm">
						发车前30分钟<text class="text-green">可在线退票</text>
					</text>
				</view>
			</view>
		</view>

		<!--乘车人-->
		<view class="bg-white margin-xs circle-corner">
			<view class="cu-bar min-height35">
				<view class="padding-lr">
					<text>乘车人</text><text class="text-xs padding-lr-sm">最多{{orderInfo.pollNum}}人</text>
				</view>
				<view class="padding-lr">
					<button class="cu-btn bg-gradual-orange sm" @click="showAddPassenger()">添加乘车人</button>
				</view>
			</view>
			<view class="cu-bar top-line" v-for="(pa, index) in passenger" :key="index">
				<view class="padding-lr flex justify-center align-center">
					<text class="cuIcon-roundclosefill text-orange" @click="delPassenger(pa, index)"></text>
					<view class="padding-lr text-sm">
						<view>{{pa.name}}</view>
						<view>{{pa.idNumber}}</view>
					</view>
				</view>
				<view class="padding-lr">
					<button @click="setHolder(pa)" class="cu-btn line-orange sm" :class="pa.isHolder ? '' : 'line-gray'">{{pa.isHolder ? '乘车人' : '确定乘车人'}}</button>
				</view>
			</view>
		</view>

		<!--添加乘客模态框-->
		<view class="cu-modal bottom-modal" :class="modalName=='addPassengerModal'?'show':''" @tap="hideModal">
			<view class="cu-dialog" @tap.stop="">
				<view class="cu-bar bg-white">
					<view class="action" @tap="hideModal">确定</view>
					<view class="action" @tap="hideModal">取消</view>
				</view>
				<view class="padding-sm" style="height: 400px">
					<view class="cu-bar bg-white circle-corner justify-center text-orange min-height40" @click="goAddPassenger()">
						<text class="cuIcon-roundadd padding-lr-xs"></text>新增乘车人
					</view>
					<view class="bg-white circle-corner margin-top-xs">
						<view class="cu-bar top-line" v-for="(pa, index) in passenger" :key="index">
							<view class="padding-lr flex justify-center align-center">
								<text class="cuIcon-write text-gray"></text>
								<view class="padding-lr text-sm text-left">
									<view>{{pa.name}}</view>
									<view>{{pa.idNumber}}</view>
								</view>
							</view>
							<view class="padding-lr">
								<text class="cuIcon-roundcheckfill text-lg " :class="pa.isHolder ? 'text-orange': ''" style="font-size: 20px"></text>
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>

		<!--取票电话-->
		<view class="bg-white margin-xs circle-corner">
			<view class="cu-bar min-height35">
				<view class="padding-lr flex">
					<text class="text-gray padding-right-sm">备注信息</text> <input type="text" v-model="phone" />
				</view>
			</view>
		</view>
		<!--提示-->
		<view class="padding-lr">
			<view class="flex">
				<text class="cuIcon-info text-orange self-start" style="margin: 2px"></text>
				<view class="padding-lr-xs text-sm">
					请规划好出行安排，注意校车发车时间，在指定上车点排队等待
				</view>
			</view>
		</view>
		<!--费用明细模态框-->
		<view class="cu-modal bottom-modal z-index1100" :class="[modalName=='detailModal'?'show':'']" @tap="hideModal">
			<view class="cu-dialog" @tap.stop="">
				<view class="bg-white">
					<view class="padding">费用明细</view>
					<view class="cu-bar padding-lr-sm top-line">
						<view>最高票面价</view>
						<view class="text-orange2">¥{{orderInfo.speedMon}} x {{orderInfo.pollNum}}人</view>
					</view>
				</view>
				<view class="cu-bar"></view>
			</view>
		</view>
		<!--最底下按钮-->
		<view class="flex bottom-fix z-index1101">
			<view class="cu-bar bg-white half-width" @click="detail()">
				<view class="padding-lr-sm">
					<view>
						<text class="text-sm text-orange2">¥</text>
						<text class="text-lg text-orange2">{{orderInfo.allPrice}}</text>
						<text class="text-sm text-gray padding-lr-xs">共{{orderInfo.pollNum}}人</text>
					</view>
					<view class="text-sm text-gray">订单总价</view>
				</view>
				<view class="padding-lr-sm flex justify-center align-center">
					<text class="text-sm text-gray">明细</text>
					<view class="padding-lr-xs cuIcon-fold rotate" :class="detailAnimation? 'rotate2': ''"></view>
				</view>
			</view>
			<view class="cu-bar bg-gradual-orange half-width justify-center" @click="goPay()">去付款</view>
		</view>
	</view>
</template>

<script>
	export default {
		components: {},
		data() {
			return {
				orderInfo: null,
				passenger: [],
				detailAnimation: false,
				modalName: '',
				phone: ''
			}
		},
		onLoad() {
			this.orderInfo = this.$store.getters.getOrderInfo
		},
		methods: {
			// 明细
			detail() {
				this.detailAnimation = !this.detailAnimation
				if (this.detailAnimation) {
					this.modalName = 'detailModal'
				} else {
					this.modalName = null
				}
			},
			// 设置取票人
			setHolder(pa) {
				if (pa.isHolder) {
					return
				}
				this.passenger.forEach(p => {
					p.isHolder = false;
				})
				pa.isHolder = true;
			},
			// 隐藏modal
			hideModal(e) {
				this.modalName = null
			},
			//显示添加乘客模态框
			showAddPassenger() {
				this.modalName = 'addPassengerModal'
			},
			delPassenger(pa, index) {
				this.passenger.splice(index, 1)
			},
			goProtocol() {
				uni.navigateTo({
					url: '/pages/richText/RichText'
				})
			},
			goPay() {
				// 检查日期是否为今天
				if (this.$day(this.orderInfo.speedDate).isSame(this.$day(), 'day')) {
					// 检查当前时间是否在发车时间之前
					const currentTime = this.$day();
					const departureTime = this.$day(this.orderInfo.speedDate + ' ' + this.orderInfo.speedTime);
					
					if (currentTime.isBefore(departureTime)) {
						// 验证是否设置了乘车人
						if (!(this.passenger.some(i => i.isHolder))) {
							this.$comm.errorToShow('请确定乘车人')
							return;
						}
						// 设置订单信息
						this.orderInfo.phone = this.phone
						this.orderInfo.passenger = this.passenger
						// 提交订单
						this.$api.addOrder({
							...this.orderInfo
						}).then(res => {
							if (res.code) {
								this.$comm.reLaunch("/pages/index/index", () => {
									setTimeout(() => {
										this.$comm.successToShow("添加成功")
										this.$store.dispatch('saveOrderInfoAction', {})
									}, 500)
								})
							} else {
								this.$comm.errorToShow(res.data)
							}
						})
					} else {
						this.$comm.errorToShow('已结束订票')
					}
				} else {
					// 如果不是今天，直接允许订票
					if (!(this.passenger.some(i => i.isHolder))) {
						this.$comm.errorToShow('请确定乘车人')
						return;
					}
					this.orderInfo.phone = this.phone
					this.orderInfo.passenger = this.passenger
					this.$api.addOrder({
						...this.orderInfo
					}).then(res => {
						if (res.code) {
							this.$comm.reLaunch("/pages/index/index", () => {
								setTimeout(() => {
									this.$comm.successToShow("添加成功")
									this.$store.dispatch('saveOrderInfoAction', {})
								}, 500)
							})
						} else {
							this.$comm.errorToShow(res.data)
						}
					})
				}
			},
			goAddPassenger() {
				if (this.passenger.length >= this.orderInfo.pollNum) {
					return this.$comm.errorToShow("座位不足")
				}
				this.$comm.navigateTo("/pages/addPassenger/addPassenger")
				uni.$once('addPassenger', (res) => {
					this.passenger.push({
						...res,
						isHolder: false
					})
				})
			}
		}
	}
</script>

<style scoped>
	.yellow-white {
		background: linear-gradient(#ffdf40, #f4f4f4);
		/* 标准的语法（必须放在最后） */
	}

	.yellow-white2 {
		/*color: linear-gradient(#ffdf40, orange); !* 标准的语法（必须放在最后） *!*/
	}

	.half-width {
		width: 50%;
	}

	.rotate2 {
		transform: rotate(180deg);
		-moz-transform: rotate(180deg);
		/* Firefox 4 */
		-webkit-transform: rotate(180deg);
		/* Safari and Chrome */
		-o-transform: rotate(180deg);
		/* Opera */
	}

	.rotate {
		transition: width 0.2s, height 0.2s;
		-moz-transition: width 0.2s, height 0.2s, -moz-transform 0.2s;
		/* Firefox 4 */
		-webkit-transition: width 0.2s, height 0.2s, -webkit-transform 0.2s;
		/* Safari and Chrome */
		-o-transition: width 0.2s, height 0.2s, -o-transform 0.2s;
		/* Opera */
	}

	.z-index1100 {
		z-index: 1100;
	}

	.z-index1101 {
		z-index: 1101;
	}
</style>
