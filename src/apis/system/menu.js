import request from '@/utils/request'

// 获取所有菜单
export function listMenu() {
  return request({
    url: '/sys/menu/queryAllMenu',
    method: 'get'
  })
}

// 查询菜单详细
export function getMenu(menuId) {
  return request({
    url: `/sys/menu/queryMenuInfo?menuId=${menuId}`,
    method: 'get'
  })
}

// 新增菜单
export function addMenu(data) {
  return request({
    url: '/sys/menu/saveMenu',
    method: 'post',
    data: data
  })
}

// 修改菜单
export function updateMenu(data) {
  return request({
    url: '/sys/menu/updateMenu',
    method: 'post',
    data: data
  })
}

// 删除菜单
export function delMenu(menuId) {
  const data = {
    menuId
  }
  return request({
    url: '/sys/menu/deleteMenu',
    method: 'post',
    data: data
  })
}

// 获取路由
export const getRouters = () => {
  return request({
    url: '/sys/menu/queryNavMenuList',
    method: 'get'
  })
}
