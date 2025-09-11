import request from "@/utils/request";

// 查询短信发送列表
export function listSend(data) {
  return request({
    url: "/email/sendEmail/querySendEmailLogList",
    method: "post",
    data: data,
  });
}

// 邮件发送管理-详情查询
export function getSend(logId) {
  return request({
    url: `/email/sendEmail/querySendEmailLogInfo?logId=${logId}`,
    method: "get",
  });
}

// 文件批量发送
export function importSendBatch(data) {
  return request({
    url: "/email/sendEmail/batchSendEmail",
    method: "post",
    data: data,
  });
}

// 获取发件人邮箱信息列表
export function querySendFromEmailListByEmail(obj) {
  return request({
    url: `email/sendEmail/querySendFromEmailListByEmail?email=${
      Object.values(obj)[0]
    }`,
    method: "get",
  });
}
export const emailSendStatusOptions = [
  {
    value: "",
    label: "全部",
  },
  {
    value: 0,
    label: "发送成功",
    type: "success",
  },
  {
    value: 1,
    label: "发送失败",
    type: "danger",
  },
];
export const emailSendStatusOptionsMapping = new Map(
  emailSendStatusOptions
    .filter((item) => item.value !== "")
    .map((item) => [item.value, item])
);
