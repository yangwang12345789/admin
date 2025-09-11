import request from "@/utils/request";

// 邮件模板-列表查询
export function queryEmailTempList(data) {
  return request({
    url: "/email/emailTemp/queryEmailTempList",
    method: "post",
    data: data,
  });
}

// 邮件模板-详情查询
export function queryEmailTempInfo(emailTempId) {
  return request({
    url: `/email/emailTemp/queryEmailTempInfo?emailTempId=${emailTempId}`,
    method: "get",
  });
}

// 邮件模板-新增模板
export function saveEmailTemp(data) {
  return request({
    url: "/email/emailTemp/saveEmailTemp",
    method: "post",
    data: data,
  });
}

// 邮件模板-修改模板
export function updateEmailTemp(data) {
  return request({
    url: "/email/emailTemp/updateEmailTemp",
    method: "post",
    data: data,
  });
}

// 邮件模板-删除模板
export function deleteEmailTemp(data) {
  return request({
    url: "/email/emailTemp/deleteEmailTemp",
    method: "post",
    data: data,
  });
}

// 邮件模板-模糊搜索
export function querySearchEmailTempList(data) {
  return request({
    url: "/email/emailTemp/queryEmailTempList",
    method: "post",
    data: Object.assign({ pageNum: 1, pageSize: 100 }, data),
  });
}
