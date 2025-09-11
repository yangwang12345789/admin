<template>
  <PageWrapLayout>
    <div class="flex">
      <div class="left">
        <div class="goodsDetail_box app-wrapper">
          <div class="emulator-frame">
            <div class="emulator-speaker"></div>
            <div :class="isDangao ? 'emulator-screen is-dangao' : 'emulator-screen'">
              <template v-if="!isDangao">
                <van-notice-bar left-icon="bell" mode="closeable" :speed="50" v-if="list.notice"
                  ><div v-html="list?.notice?.content"></div
                ></van-notice-bar>
                <div class="search_wrap">
                  <p>请输入商品名称</p>
                </div>
              </template>
              <div class="index_box_wrap banner">
                <van-swipe :autoplay="3000">
                  <van-swipe-item v-for="image in list.bannerList" :key="image.mallActiveId">
                    <img :src="image.activeImg" />
                  </van-swipe-item>
                </van-swipe>
              </div>
              <div class="index_box_wrap user_notice" v-if="!isDangao">
                <img src="../../../assets/images/user_notice_img.png" class="hot_title" />
              </div>
              <div class="index_box_wrap category_wrap" v-if="!isDangao">
                <div class="container_wrap">
                  <ul class="container" ref="scrollCategory">
                    <li class="item" v-for="item in categoryList" :key="item.cid">
                      <img :src="item.cidUrl" />
                      <p class="text">{{ item.cidName }}</p>
                    </li>
                  </ul>
                </div>
              </div>
              <template v-else>
                <div class="index1_limit_wrap">
                  <div class="limit_left">
                    <img src="../../../assets/images/icon_bean2.png" />
                    <div>
                      <p>礼豆余额 <b>1000</b></p>
                      <span>有限期至 2024-12-31 23:59:59</span>
                    </div>
                  </div>
                  <a>兑换记录<van-icon name="arrow" size="12" /></a>
                </div>
                <router-link to="/" class="dangao_user_notice">
                  <img src="../../../assets/images/user_notice_img1.png" class="hot_title" />
                </router-link>
              </template>

              <div class="scene_wrap1" v-if="list.twoList.length && !isDangao">
                <div class="scene_top">
                  <h3>热门主题</h3>
                </div>
                <ul>
                  <li v-for="item in list.twoList" :key="item.mallActiveId">
                    <img :src="item.activeImg" />
                  </li>
                </ul>
              </div>
              <template v-if="!isDangao">
                <ul class="activity01_wrap" v-if="list.thrList.length">
                  <li class="activity01_item" v-for="(item, index) in list.thrList" :key="index">
                    <img :src="item.activeImg" />
                  </li>
                </ul>
                <div class="activity02_wrap" v-if="list.fourList.length">
                  <div
                    class="index_box_wrap activity02"
                    v-for="item in list.fourList"
                    :key="item.mallActiveId"
                  >
                    <h3>
                      <div>{{ item.activeName }}</div>
                      <span>查看<van-icon name="arrow" size="14" /></span>
                    </h3>
                    <div v-if="[1, 3].includes(item.activeShowContent)">
                      <img :src="item.activeImg" class="fourth-img" />
                    </div>
                    <ul v-if="[2, 3].includes(item.activeShowContent)">
                      <li v-for="goods in item.activeGoodsList" :key="goods.mallGoodsId">
                        <img :src="goods.goodsUrl" />
                        <p class="ell-row-2">{{ goods.goodsName }}</p>
                        <h4>
                          <img src="../../../assets/images/icon_bean.png" />{{
                            goods.mallGoodsPrice
                          }}
                        </h4>
                      </li>
                    </ul>
                  </div>
                </div>
              </template>
              <div class="dangao" v-else>
                <ul class="activity01_wrap">
                  <li class="activity01_item">
                    <img
                      v-if="list.thrList && list.thrList[0]?.activeImg"
                      :src="list.thrList[0].activeImg"
                    />
                  </li>
                </ul>
                <ul class="activity01_wrap">
                  <li class="activity01_item">
                    <img
                      v-if="list.fourList && list.fourList[0]?.activeImg"
                      :src="list.fourList[0].activeImg"
                    />
                  </li>
                </ul>
              </div>
              <div class="activity02_wrap" v-if="list.sixList && !isDangao">
                <div class="index_box_wrap activity02">
                  <h3>
                    <div>爆款推荐</div>
                    <span>查看<van-icon name="arrow" size="14" /></span>
                  </h3>
                  <div>
                    <img :src="list.sixList.activeImg" style="width: 100%; height: 100px" />
                  </div>
                </div>
              </div>
            </div>
            <div class="emulator-button"></div>
          </div>
        </div>
      </div>

      <div class="right flex-1">
        <div class="list" v-for="item in activeFloorOptions" :key="item.value">
          <template v-if="mallType !== 5 || (isDangao && [1, 3, 4].includes(item.value))">
            <div class="header">
              <div class="title">{{ item.label }}</div>
            </div>
            <div>
              <activeList
                @onRefreshPreview="onRefreshPreview"
                ref="activeListRef"
                :activeFloor="item.value"
                :mallId="mallId"
                :mallName="mallName"
              />
            </div>
          </template>
        </div>
      </div>
    </div>
  </PageWrapLayout>
</template>
<script setup>
import {
  queryActivePreviewInfoByMallId,
  queryActivePreviewMallGoodsCategoryList
} from '@/apis/gift/coupon'
import { activeFloorOptions } from '@/apis/gift/coupon'
import activeList from '@/views/gift/coupon/active.vue'
import { computed, onMounted, ref } from 'vue'

const props = defineProps(['mallType', 'mallId', 'mallName'])
const list = ref({
  bannerList: [],
  twoList: [],
  thrList: [],
  fourList: []
})
const categoryList = ref([])
const mallType = computed(() => +props.mallType)
const isDangao = computed(() => +props.mallType === 5)

const onRefreshPreview = () => {
  getPreviewData()
}

const getPreviewData = () => {
  const mallId = props.mallId
  queryActivePreviewInfoByMallId(mallId).then((response) => {
    if (response.resCode === '200') {
      list.value = response.data
    }
  })
}

const getCategory = () => {
  const mallId = props.mallId
  queryActivePreviewMallGoodsCategoryList(mallId).then((response) => {
    if (response.resCode === '200') {
      categoryList.value = response.data.categoryList
    }
  })
}

const activeListRef = ref()

onMounted(() => {
  getPreviewData()
  getCategory()
})
</script>

<style lang="scss">
.goodsDetail_box {
  .van-stepper--round .van-stepper__plus {
    background: linear-gradient(138deg, #fbd3a2 0%, #cf9558 100%);
  }
  .van-stepper--round .van-stepper__minus {
    color: #cf9558;
    border: 1px solid #cf9558;
  }
  .van-button {
    background: linear-gradient(138deg, #fbd3a2 0%, #cf9558 100%);
    border: 0;
    color: #fff;
  }
  .van-popup {
    position: sticky;
  }
  .van-goods-action {
    position: sticky;
    height: 59px;
    border-top: 1px solid #ececec;
    padding: 0 10px;
  }
  .van-goods-action-button {
    height: 38px;
    border-radius: 18px;
    width: 100%;
  }
  .van-goods-action-button--warning {
    background: 0;
    border: 2px solid #c99a61;
    color: #c99a61;
    margin-left: 20px;
    margin-right: 25px;
  }
  .sku_cover_footer {
    position: absolute;
    bottom: 10px;
    width: 90%;
    left: 0;
    right: 0;
    margin: auto;
    .van-button {
      width: 100%;
      height: 40px;
      font-size: 18px;
    }
  }
  .van-notice-bar {
    margin-left: -10px;
    margin-right: -10px;
  }
}
</style>

<style lang="scss" scoped>
.back-icon {
  padding: 24px 0 0 24px;
}
.flex {
  align-items: flex-start;
}
.left,
.right {
  padding: 16px;
}
.right {
  text-align: left;
  overflow: auto;
  max-height: 730px;
  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .title {
    font-weight: bold;
    margin: 16px 0;
    font-size: 16px;
  }
  .more {
    font-size: 12px;
  }
}
.goodsDetail_box {
  width: 375px;
  .ell-row-2 {
    word-break: break-all;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
  }

  p {
    margin: 0;
  }
  .emulator-frame {
    height: 77vh;
    overflow-y: scroll;
    background: #fbfbfb;
  }
  .emulator-frame,
  .emulator-speaker,
  .emulator-screen,
  .emulator-button {
    border: 1px solid #ddd;
    border-radius: 10px;
  }
  .emulator-speaker {
    height: 5px;
    width: 40px;
    margin: 25px auto;
  }
  .emulator-screen {
    background: linear-gradient(180deg, #bf916e 0%, #d6bca8 77%, #f5f5f5 100%);
    border-radius: 3px;
    margin: 0 5px;
    min-height: 400px;
    padding: 0 10px 10px;
    &.is-dangao {
      background: #f6f6f6;
    }
  }
  .emulator-button {
    border-radius: 100%;
    width: 30px;
    height: 30px;
    margin: 10px auto;
  }
  .index_box_wrap {
    background: #ffffff;
    border-radius: 6px;
  }
  .search_wrap {
    margin: 8px auto;
    display: flex;
    width: 100%;
    height: 32px;
    background: #ffffff;
    border-radius: 40px;
    padding: 0 8px;
    justify-content: space-between;
    align-items: center;
    p {
      font-size: 14px;
      color: #999999;
      &::before {
        display: inline-block;
        content: '';
        width: 18px;
        height: 18px;
        background: url('../../../assets/images/icon-search.png') no-repeat 100% 100% / cover;
        margin-right: 6px;
        vertical-align: middle;
      }
    }
  }
  .banner {
    width: 100%;
    border-radius: 6px;
    img {
      display: block;
      width: 100%;
      border-radius: 6px;
    }
  }

  .category_wrap {
    padding: 12px 4px 0;
    width: 100%;
    .container_wrap {
      -ms-overflow-style: none;
    }
    ::-webkit-scrollbar {
      display: none;
      width: 0;
      height: 0;
      color: transparent;
    }
    .container {
      min-height: 128px;
      max-height: 200px;
      display: flex;
      align-items: center;
      flex-flow: column wrap;
      overflow-x: scroll;
      .item {
        display: inline-block;
        width: 20%;
        text-align: center;
        margin-bottom: 16px;
        img {
          display: block;
          width: 50px;
          height: 50px;
          background: #fff;
          margin: 0 auto 10px;
        }
        .text {
          font-size: 12px;
          line-height: 1.5;
          text-align: center;
        }
      }
    }
    .scroll_bar {
      position: relative;
      width: 0.5rem;
      height: 0.06rem;
      background: #fbebd9;
      border-radius: 0.03rem;
      margin: 0 auto;
      margin-top: 0.1rem;
      .stripes {
        height: 0.06rem;
        background: #cf9558;
        border-radius: 0.03rem;
        position: absolute;
        left: 0;
        top: 0;
      }
    }
  }
  .user_notice {
    width: 100%;
    img {
      display: block;
      width: 100%;
      margin: 15px 0;
    }
  }
  .scene_wrap1 {
    margin: 10px 0;
    background: #ffffff;
    border-radius: 6px;
    padding: 6px;
    .scene_top {
      h3 {
        font-size: 16px;
        line-height: 2;
        margin: 0;
        color: #331e0b;
        font-weight: 500;
      }
    }
    ul {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      text-align: center;
      li {
        position: relative;
        width: 24%;
        img {
          width: 100%;
          display: block;
        }
      }
    }
  }
  .activity01_wrap {
    width: 100%;
    display: flex;
    margin: 10px 0;
    li {
      img {
        width: 100%;
        display: block;
      }
      &:first-child {
        margin-right: 10px;
      }
    }
  }
  .index1_limit_wrap {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: #fff;
    border-radius: 8px;
    line-height: 1.5;
    padding: 13px 13px 10px;
    position: relative;
    top: -10px;
    .limit_left {
      display: flex;
      align-items: center;
      img {
        width: 27px;
        vertical-align: middle;
        margin-right: 13px;
      }
      p {
        font-size: 16px;
        b {
          color: #f1373d;
        }
      }
      span {
        display: block;
        font-size: 12px;
        color: #999999;
      }
    }
    a {
      font-size: 12px;
      color: #999999;
    }
  }
  .dangao_user_notice {
    display: block;
    margin-bottom: 23px;
    margin-top: 0;
    img {
      display: block;
      width: 96%;
      margin: 0 auto;
    }
  }
  .dangao {
    .activity01_wrap {
      width: 100%;
      padding: 0 0.2rem;
      margin-bottom: 0.2rem;
      .activity01_item {
        margin: 0 !important;
      }
      li {
        img {
          width: 100%;
          height: auto;
          display: block;
          border-radius: 0.2rem;
        }
      }
    }
  }

  .activity02_wrap {
    .fourth-img {
      width: 100%;
      height: auto;
      display: block;
      margin-bottom: 0.25rem;
    }
    .activity02 {
      margin: 10px 0;
      padding: 6px;
      h3 {
        font-size: 16px;
        margin: 0;
        color: #331e0b;
        font-weight: 500;
        line-height: 2;
        display: flex;
        justify-content: space-between;
        align-items: center;
        span {
          font-size: 12px;
          color: #999999;
          line-height: 18px;
        }
      }
      ul {
        display: flex;
        li {
          width: 33%;
          margin-right: 6px;
          img {
            width: 100%;
            height: 80px;
          }
          p {
            line-height: 16px;
            font-size: 12px;
            margin-bottom: 5px;
          }
          h4 {
            color: #d80f21;
            font-size: 12px;
            line-height: 16px;
            font-weight: normal;
            img {
              width: 16px;
              height: 16px;
              vertical-align: bottom;
            }
          }
          &:last-child {
            margin-right: 0;
          }
        }
      }
    }
  }
}
</style>
