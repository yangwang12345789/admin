import request from '@/utils/request'
// 查询礼券数据分析列表
export function listGiftCardData(data) {
  return request({
    url: '/admin/box/giftCardData',
    method: 'post',
    data: data
  })
}
