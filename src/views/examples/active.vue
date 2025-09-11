<template>
  <div class="flex">
    <div class="left">
      <div class="goodsDetail_box app-wrapper">
        <div class="emulator-frame">
          <div class="emulator-speaker"></div>
          <div class="emulator-screen">
            <van-notice-bar left-icon="bell" mode="closeable" :speed="50" v-if="data.notice">{{
              data.notice.content
            }}</van-notice-bar>
            <div class="search_wrap">
              <p>请输入商品名称</p>
            </div>
            <div class="index_box_wrap banner">
              <van-swipe :autoplay="3000">
                <van-swipe-item v-for="image in list.bannerList" :key="image.mallActiveId">
                  <img :src="image.activeImg" />
                </van-swipe-item>
              </van-swipe>
            </div>
            <div class="index_box_wrap user_notice">
              <img src="../../assets/images/user_notice_img.png" class="hot_title" />
            </div>
            <div class="index_box_wrap category_wrap">
              <div class="container_wrap">
                <ul class="container" ref="scrollCategory">
                  <li class="item" v-for="(item, index) in categoryList" :key="index">
                    <img :src="item.categoryImg" />
                    <p class="text">{{ item.name }}</p>
                  </li>
                </ul>
              </div>
            </div>

            <div class="scene_wrap1" v-if="list.twoList.length">
              <div class="scene_top">
                <h3>热门主题</h3>
              </div>
              <ul>
                <li v-for="item in list.twoList" :key="item.mallActiveId">
                  <img :src="item.activeImg" />
                </li>
              </ul>
            </div>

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
                  {{ item.activeName }}<span>查看<van-icon name="arrow" size="14" /></span>
                </h3>
                <ul>
                  <li v-for="goods in item.activeGoodsList" :key="goods.mallGoodsId">
                    <img :src="goods.goodsUrl" />
                    <p class="ell-row-2">{{ goods.goodsName }}</p>
                    <h4><img src="../../assets/images/icon_bean.png" />{{ goods.goodsPrice }}</h4>
                  </li>
                </ul>
              </div>
            </div>

            <div class="activity02_wrap" v-if="list.sixList">
              <div class="index_box_wrap activity02">
                <h3>
                  爆款推荐<span>查看<van-icon name="arrow" size="14" /></span>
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
        <div class="header">
          <div class="title">{{ item.label }}</div>
          <div class="more link" @click="goActiveDetail(item.value)">
            查看更多 <el-icon><ArrowRight /></el-icon>
          </div>
        </div>
        <div>
          <activeList
            :hasPagination="false"
            :data="list[item.value]"
            :loading="loading"
            @onRefreshPreview="onRefreshPreview"
          />
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import data from './active.json'
import { giftActiveList } from '@/apis/gift/coupon'
import { activeFloorOptions } from '@/apis/gift/coupon'
import activeList from '@/views/gift/coupon/active.vue'
import { onActivated, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
const activeFloorArray = activeFloorOptions.map((item) => item.value)
const router = useRouter()
const route = useRoute()
const list = ref(data)
const categoryList = ref([])
const loading = ref(true)
const goActiveDetail = (activeFloor) => {
  router.push({
    path: '/gift/coupon/active',
    query: { mallId: route.query.mallId, name: route.query.mallName, activeFloor }
  })
}
const onRefreshPreview = () => {}

const getList = () => {
  const mallId = route.query.mallId
  Promise.all(
    activeFloorArray.map((item, index) =>
      giftActiveList({
        mallId,
        pageNum: 1,
        pageSize: 10,
        activeFloor: item
      })
    )
  ).then((result) => {
    loading.value = false
    result.forEach((response, index) => {
      if (response.resCode === '200') {
        list.value[index + 1] = response.data.list.slice(0, 5)
      }
    })
  })
}

onActivated(() => {
  getList()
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
  max-height: 800px;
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
        background: url('../../assets/images/icon-search.png') no-repeat 100% 100% / cover;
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
      height: 160px;
      border-radius: 6px;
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
  .activity02_wrap {
    .activity02 {
      margin: 10px 0;
      padding: 6px;
      h3 {
        font-size: 16px;
        margin: 0;
        color: #331e0b;
        font-weight: 500;
        line-height: 2;
        span {
          float: right;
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
            height: 32px;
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
