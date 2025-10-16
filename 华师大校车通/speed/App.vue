<script>
	import Vue from 'vue'
	export default {
		onLaunch: function() {
			uni.getSystemInfo({
				success: function(e) {
					Vue.prototype.ScreenHeight = e.screenHeigh
					Vue.prototype.StatusBar = e.statusBarHeight;
					let custom = wx.getMenuButtonBoundingClientRect();
					Vue.prototype.Custom = custom;
					Vue.prototype.CustomBar = custom.bottom + custom.top - e.statusBarHeight;

				}
			})
		}
	}
</script>

<style>
	/*每个页面公共css */
	@import "static/css/main.css";
	@import "static/css/icon.css";
	@import "static/css/animation.css";
</style>
