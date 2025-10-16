import * as common from './common.js';
import * as db from './db.js'
import {
	apiBaseUrl
} from './config.js'

// 需要登陆的，都写到这里，否则就是不需要登陆的接口
const methodsToken = [
	'userInfoInit',
	'getbeginMoneyUser',
	'userRecharge',
	'addOrder',
	'getOrder',
	'delOrder',
	'updataOrder'
];


let loadingCount = 0;

function addLoading() {
	if (loadingCount == 0) {
		uni.showLoading({
			title: '加载中'
		});
	}
	loadingCount++
}

function isCloseLoading() {
	loadingCount--
	if (loadingCount == 0) {
		uni.hideLoading();
	}
}

const post = (url, data, Loading = 'true') => {
	if (Loading) {
		addLoading()
	}
	return new Promise((resolve, reject) => {
		let header = {
			'Accept': 'application/json',
			'Content-Type': 'application/json'
			// 'Content-Type': 'application/x-www-form-urlencoded', //自定义请求头信息
		};

		if (methodsToken.indexOf(url) >= 0) {
			// 判断token是否存在
			// 获取用户token
			let token = db.get("token");
			if (!token) {
				common.jumpToLogin();
				return false;
			} else {
				header.token = token;
			}
		} else {
			let token = db.get("token");
			if (token) {
				header.token = token;
			}
		}

		uni.request({
			url: apiBaseUrl + url,
			data: data,
			header: header,
			method: 'POST',
			success: (response) => {
				// uni.hideLoading();
				// isCloseLoading()
				const result = response.data;
				resolve(result);
			},
			complete: () => {
				// uni.hideLoading();
				if (Loading) {
					isCloseLoading()
				}
			},
			fail: (error) => {
				// uni.hideLoading();
				// isCloseLoading()
				if (error && error.response) {
					reject(error.response);
				}
			},
		});
	})

}

const get = (url) => {
	uni.showLoading({
		title: '加载中'
	});
	return new Promise((resolve, reject) => {
		uni.request({
			url: apiBaseUrl + url,
			header: {
				'Accept': 'application/json',
				'Content-Type': 'application/json',
				// 'Content-Type': 'application/x-www-form-urlencoded', //自定义请求头信息
			},
			method: 'GET',
			success: (response) => {
				uni.hideLoading();
				resolve(response.data)
			},
			fail: (error) => {
				uni.hideLoading();
				if (error && error.response) {
					reject(error.response);
				}
			},
			complete: () => {
				setTimeout(function() {
					uni.hideLoading();
				}, 250);
			}
		});
	})

}
/**
 * 所有的请求
 */
//用户登录
export const login = (data) => post('login', data);
//修改用户的初始的信息
export const upinfoLogin = (data) => post('upinfoLogin', data);
//更新用户界面显示的信息
export const userInfoInit = (data) => post('userInfoInit', data, false);
//获取用户余额
export const getbeginMoneyUser = (data) => post('getbeginMoneyUser', data);
//充值
export const userRecharge = (data) => post('userRecharge', data);
//获取首页轮播图
export const getSwiperList = () => get('getSwiperList');
//查询列车
export const getSpeedList = (data) => post('getSpeedList', data)
//添加订单
export const addOrder = (data) => post('addOrder', data)
//获取全部订单
export const getOrder = (data) => post('getOrder', data)
//删除订单
export const delOrder = (data) => post('delOrder', data)
//修改订单座位
export const updataOrder = (data) => post('updataOrder', data)
export {
	apiBaseUrl
};
