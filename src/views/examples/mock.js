// 模拟生成测试数据（ID 1~50）
const generateMockData = (start, end) => {
  return Array.from({ length: end - start + 1 }, (_, i) => ({
    id: start + i,
    name: `数据${start + i}`,
    status: Math.random() > 0.3 // 随机状态
  }))
}

// 模拟获取所有数据ID（实际可能通过单独接口）
export const mockGetAllIds = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // 生成1~50的ID集合
      resolve(Array.from({ length: 50 }, (_, i) => i + 1))
    }, 300)
  })
}

// 模拟分页获取数据（实际替换为真实API）
export const mockGetPageData = ({ page, size }) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const start = (page - 1) * size
      const end = start + size
      const data = generateMockData(start + 1, Math.min(end, 50))
      resolve({
        data,
        total: 50 // 总数据量
      })
    }, 300)
  })
}
