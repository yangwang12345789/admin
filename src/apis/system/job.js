import request from '@/utils/request'

// 定时任务-列表
export function listJob(data) {
  return request({
    url: '/admin/schedule/job/list',
    method: 'post',
    data: data
  })
}

// 定时任务-详情
export function getJobInfo(jobId) {
  return request({
    url: '/admin/schedule/job/info?jobId=' + jobId,
    method: 'get'
  })
}

// 定时任务-新增
export function addJob(data) {
  return request({
    url: '/admin/schedule/job/save',
    method: 'post',
    data: data
  })
}

// 定时任务-修改
export function updateJob(data) {
  return request({
    url: '/admin/schedule/job/update',
    method: 'post',
    data: data
  })
}

// 定时任务-删除
export function delJob(jobIds) {
  return request({
    url: '/admin/schedule/job/delete',
    method: 'post',
    data: { jobIds }
  })
}

// 定时任务-暂停运行
export function pauseJob(jobIds) {
  return request({
    url: '/admin/schedule/job/pause',
    method: 'post',
    data: { jobIds }
  })
}

// 定时任务-立即运行
export function runJob(jobIds) {
  return request({
    url: '/admin/schedule/job/run',
    method: 'post',
    data: { jobIds }
  })
}

// 定时任务-恢复运行
export function resumeJob(jobIds) {
  return request({
    url: '/admin/schedule/job/resume',
    method: 'post',
    data: { jobIds }
  })
}

// 定时任务日志-列表
export function listJobLog(data) {
  return request({
    url: '/admin/schedule/job/log/list',
    method: 'post',
    data: data
  })
}
