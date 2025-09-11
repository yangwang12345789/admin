<template>
  <PageWrapLayout>
    <div class="flex">
      <div class="left">
        <div class="goodsDetail_box app-wrapper">
          <div class="emulator-frame">
            <div class="emulator-speaker"></div>
            <div :class="'emulator-screen'">
              <div class="index_box_wrap banner">
                <van-swipe :autoplay="3000">
                  <van-swipe-item v-for="img in list.bannerList" :key="img.mallActiveId">
                    <img :src="img.activeImg" />
                  </van-swipe-item>
                </van-swipe>
              </div>

              <div class="index_container">
                <div class="index_goods_wrap index_box_common">
                  <div
                    class="index_goods_item"
                    v-for="item in list.activeList"
                    :key="item.mallActiveId"
                  >
                    <div class="index_goods_title">
                      <div class="title bold_text">{{ item.activeTitle }}</div>
                      <text class="english_text">{{ item.activeSubtitle }}</text>
                      <img v-if="item.activeImg" :src="item.activeImg" />
                      <div class="sub_title english_text">{{ item.activeSubtitle2 }}</div>
                    </div>
                    <div class="index_goods_list">
                      <div
                        class="index_goods_list_item"
                        v-for="i in item.activeGoodsList"
                        :key="i.mallGoodsId"
                      >
                        <img :src="i.goodsUrl" />
                        <div class="ell-row-1">{{ i.goodsName }}</div>
                        <div class="label">{{ i.handpickLabel }}</div>
                        <div class="price english_text" v-if="i.goodsType !== 1">
                          <span>￥</span>{{ i.mallGoodsPrice }}
                        </div>
                        <div class="price english_text" v-else>
                          {{ i.mallGoodsPrice }}<span>豆</span>
                        </div>
                        <div class="bottom">立即订购</div>
                      </div>
                    </div>
                  </div>
                  <div class="index_goods_item">
                    <div class="index_goods_title" v-if="list.recommendActive?.activeTitle">
                      <div class="title bold_text">{{ list.recommendActive.activeTitle }}</div>
                      <text class="english_text">{{ list.recommendActive.activeSubtitle }}</text>
                      <img
                        v-if="list.recommendActive.activeImg"
                        :src="list.recommendActive.activeImg"
                      />
                      <div class="sub_title english_text">
                        {{ list.recommendActive.activeSubtitle2 }}
                      </div>
                    </div>
                    <div class="index_goods_list">
                      <div
                        class="index_goods_list_item"
                        v-for="i in list.recommendActive.activeGoodsList"
                        :key="i.mallGoodsId"
                      >
                        <img :src="i.goodsUrl" />
                        <div class="ell-row-1">{{ i.goodsName }}</div>
                        <div class="label">{{ i.handpickLabel }}</div>
                        <div class="price english_text" v-if="i.goodsType !== 1">
                          <span>￥</span>{{ i.mallGoodsPrice }}
                        </div>
                        <div class="price english_text" v-else>
                          {{ i.mallGoodsPrice }}<span>豆</span>
                        </div>
                        <div class="bottom">立即订购</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="index_footer_wrap">
                  <img :src="list.bottomList[0]?.activeImg" />
                </div>
              </div>
            </div>
            <div class="emulator-button"></div>
          </div>
        </div>
      </div>

      <div class="right flex-1">
        <div
          class="list"
          v-for="item in activeFloorOptions.filter((item) => item.value !== '')"
          :key="item.value"
        >
          <div class="header">
            <div class="title">{{ item.label }}</div>
          </div>
          <div>
            <activeList
              @onRefreshPreview="onRefreshPreview"
              ref="activeListRef"
              :activeFloor="item.value"
            />
          </div>
        </div>
      </div>
    </div>
  </PageWrapLayout>
</template>
<script setup>
import { queryActivePreviewInfo } from '@/apis/coffeemini/active'
import { activeFloorOptions } from '@/apis/coffeemini/active'
import activeList from '@/views/coffeemini/active/activeList.vue'
import { onBeforeMount, ref } from 'vue'

const list = ref({
  bannerList: [],
  activeList: [],
  bottomList: [],
  recommendActive: {
    activeGoodsList: []
  },
  shareImgInfo: null
})

const onRefreshPreview = () => {
  getPreviewData()
}

const getPreviewData = () => {
  queryActivePreviewInfo().then((response) => {
    if (response.resCode === '200') {
      list.value = response.data
    }
  })
}

const activeListRef = ref()

onBeforeMount(() => {
  getPreviewData()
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
.left,
.right {
  padding: 16px;
}
.flex {
  align-items: flex-start;
}

.right {
  padding: 16px;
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
  width: 344px;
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
    background: #f6f7f5;
    border-radius: 3px;
    min-height: 400px;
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
  .banner {
    width: 100%;
    border-radius: 6px;
    img {
      display: block;
      width: 100%;
      border-radius: 6px;
    }
  }
  .index_goods_item {
    margin-top: 61px;
  }
  .index_goods_item .index_goods_title {
    text-align: center;
    color: #371e05;
  }
  .index_goods_item .index_goods_title .title {
    font-size: 23px;
    line-height: 23px;
    letter-spacing: 1px;
    padding: 0 0 2px;
    font-weight: 500;
  }
  .index_goods_item .index_goods_title text {
    font-size: 12px;
    line-height: 14px;
    font-weight: 600;
  }
  .index_goods_item .index_goods_title img {
    width: 100%;
    height: 238px;
    margin-top: 48px;
  }
  .index_goods_item .index_goods_title .sub_title {
    font-size: 10px;
    line-height: 10px;
    letter-spacing: 1px;
    padding: 23px 0;
    font-weight: 600;
  }
  .index_footer_wrap {
    margin-top: 50px;
  }
  .index_footer_wrap img {
    width: 100%;
    height: auto;
  }
  .index_goods_item .index_goods_list {
    display: flex;
    justify-content: space-between;
    padding: 0 10px;
    flex-wrap: wrap;
  }
  .index_goods_list .index_goods_list_item {
    margin-top: 5px;
    width: 145px;
    text-align: center;
    margin-bottom: 20px;
  }
  .index_goods_list .index_goods_list_item img {
    width: 100%;
    height: 145px;
  }
  .index_goods_list .index_goods_list_item .ell-row-1 {
    width: 100%;
    font-size: 15px;
    line-height: 20px;
    margin: 28px 0 8px;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
  }
  .index_goods_list .index_goods_list_item .label {
    width: 100%;
    font-size: 13px;
    line-height: 13px;
    margin-bottom: 11px;
    color: #727272;
  }
  .index_goods_list .index_goods_list_item .price {
    width: 100%;
    font-size: 17px;
    line-height: 17px;
    margin-bottom: 14px;
    font-weight: 600;
  }
  .index_goods_list .index_goods_list_item .bottom {
    width: 90px;
    height: 21px;
    font-size: 13px;
    line-height: 21px;
    color: #fff;
    background-color: #000;
    text-align: center;
    margin: 0 auto;
  }
}
</style>
