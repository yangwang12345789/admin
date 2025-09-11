export const columns = [
  {
    name: 'bannerName',
    label: '位置'
  },
  {
    name: 'urlSize',
    label: 'UI尺寸'
  },
  {
    name: 'iconUrl',
    label: '图标图片',
    slot: true
  },
  {
    name: 'bannerUrl',
    label: '图片',
    slot: true
  },

  {
    name: 'fontColor',
    label: '颜色'
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 200
  }
]
