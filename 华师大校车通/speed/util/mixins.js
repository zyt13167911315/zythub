/**
 * 图片放大观看
 */
export const previewImageMix = {
	methods: {
		previewImage: function(e) {
			let index = e.currentTarget.dataset.index;
			let urllist = e.currentTarget.dataset.urllist;
			uni.previewImage({
				current: index,
				urls: urllist
			})
		}
	}
}
