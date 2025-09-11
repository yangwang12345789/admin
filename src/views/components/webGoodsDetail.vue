<template>
  <div class="goodsDetail_box app-wrapper">
    <div class="emulator-frame">
      <div class="emulator-speaker"></div>
      <div class="emulator-screen">
        <div class="banner">
          <van-swipe :autoplay="800" lazy-render :loop="true" :touchable="true">
            <van-swipe-item v-for="(image, index) in goodsBanner" :key="index">
              <img :src="image.url" style="object-fit: cover" />
            </van-swipe-item>
          </van-swipe>
        </div>
        <div class="goods_info_wrap">
          <h2>
            <img src="@/assets/images/icon_bean.png" />{{
              goodsInfoObj.goodsSellPrice
                ? goodsInfoObj.goodsSellPrice
                : goodsInfoObj.mallGoodsPrice
            }}
          </h2>
          <h3>
            {{ goodsInfoObj.goodsName ? goodsInfoObj.goodsName : goodsInfoObj.mergeGoodsName }}
          </h3>
          <p>
            {{
              goodsInfoObj.goodsIntro ? goodsInfoObj.goodsIntro : goodsInfoObj.mergeGoodsIntroduce
            }}
          </p>
          <span>{{
            goodsInfoObj.goodsHint ? goodsInfoObj.goodsHint : goodsInfoObj.mergeGoodsHint
          }}</span>
        </div>
        <ul class="goods_detail_center">
          <li @click="toggleSkuModal('choice')">
            <template v-if="goodsInfoObj.goodsType == 2">
              <p v-if="selectSku.cateValsText"><span>选择</span>{{ selectSku.cateValsText }}</p>
              <p v-else><span>选择</span>请选择规格/数量</p>
              <span class="right-icon"
                >选择<el-icon><ArrowRight /></el-icon
              ></span>
            </template>
            <template v-else>
              <p v-if="selectSku.cateVals"><span>选择</span>{{ selectSku.cateVals }}</p>
              <p v-else><span>选择</span>请选择规格/数量</p>
              <span class="right-icon"
                >选择<el-icon><ArrowRight /></el-icon
              ></span>
            </template>
          </li>
          <li v-if="goodsInfoObj.goodsType !== 1">
            <p><span>发货</span>包邮</p>
            <span class="right-icon" @click="handleViewRegion"
              >查看<el-icon><ArrowRight /></el-icon
            ></span>
          </li>
          <li v-else>
            <p><span>发货</span>短信</p>
          </li>
          <li v-if="goodsInfoObj.isSupportRefund == 0">
            <p>支持无理由退换货</p>
          </li>
        </ul>
        <div class="detail_pic_wrap">
          <p>商品详情</p>
          <div class="detail_pic" v-for="(image, index) in goodsDetailImg" :key="index">
            <img :src="image.url" />
          </div>
        </div>
        <div class="goodsDetail_placehodler"></div>

        <p class="sellOutTips" v-if="goodsInfoObj.goodsStock == 0">商品已售罄</p>
        <div class="sellOutTips2 van-goods-action">
          <van-button
            :disabled="goodsInfoObj.goodsStock == 0"
            @click="toggleSkuModal('choice')"
            class="van-goods-action-button"
            >立即兑换</van-button
          >
        </div>

        <van-popup
          round
          v-model:show="showRegion"
          closeable
          close-icon="close"
          position="bottom"
          :style="{ height: '70%' }"
        >
          <div class="region_cover">
            <h4>发货服务</h4>
            <ul>
              <li>
                <p>预览不支持显示配送地区</p>
              </li>
            </ul>
          </div>
        </van-popup>
        <!-- 组合品选择规格 -->
        <van-popup
          v-if="goodsInfoObj.goodsType === 2"
          round
          v-model:show="isShowSku"
          closeable
          close-icon="close"
          position="bottom"
        >
          <div class="sku_cover">
            <dl class="sku_cover_top">
              <dt>
                <img :src="goodsInfoObj.goodsUrl" />
              </dt>
              <dd>
                <h3>
                  <img src="@/assets/images/icon_bean.png" />{{
                    goodsInfoObj.goodsSellPrice || goodsInfoObj.mallGoodsPrice
                  }}
                </h3>
                <p v-if="checkedGoodsObj.cateValsText">
                  已选：{{ checkedGoodsObj.cateValsText }} &nbsp;&nbsp;&nbsp;<br />库存：{{
                    checkedGoodsObj.currentStock
                  }}
                </p>
                <p v-else>请选择规格属性</p>
              </dd>
            </dl>
            <div class="sku_cover_list">
              <div class="sku_cover_item" v-for="(item, index) in parcelSkuList" :key="item.skuId">
                <h4>{{ item.goodsName }}</h4>
                <ul>
                  <li
                    v-for="subItem in item.goodsSkuList"
                    :key="subItem.skuId"
                    @click="handleChooseParcelCate(index, subItem, item)"
                    :class="
                      checkedGoodsObj?.checkList?.[index]?.skuId === subItem.skuId ? 'active' : ''
                    "
                  >
                    {{ subItem.cateVals }}
                  </li>
                </ul>
              </div>
            </div>
            <div class="sku_cover_bottom">
              <h4>购买数量</h4>
              <van-stepper
                v-model="goodsNum"
                theme="round"
                button-size="22"
                disable-input
                :max="checkedGoodsObj.currentStock"
              />
            </div>
          </div>
          <div class="sku_cover_footer">
            <van-button round type="info" @click="confirmSkuModal">确认</van-button>
          </div>
        </van-popup>
        <!-- 单品选择规格 -->
        <van-popup
          v-else
          round
          v-model:show="isShowSku"
          closeable
          close-icon="close"
          position="bottom"
          :style="{ height: '70%' }"
        >
          <div class="sku_cover">
            <dl class="sku_cover_top">
              <dt>
                <img :src="checkedGoodsObj.skuUrl || goodsInfoObj.goodsUrl" />
              </dt>
              <dd>
                <h3>
                  <img src="@/assets/images/icon_bean.png" />{{
                    goodsInfoObj.goodsSellPrice || goodsInfoObj.mallGoodsPrice
                  }}
                </h3>
                <p v-if="checkedGoodsObj.cateVals">
                  已选：{{ checkedGoodsObj.cateVals }} &nbsp;&nbsp;&nbsp;<br />库存：{{
                    checkedGoodsObj.currentStock
                  }}
                </p>
                <p v-else>请选择规格属性</p>
              </dd>
            </dl>
            <div class="sku_cover_list">
              <div class="sku_cover_item" v-for="(item, index) in skuList" :key="index">
                <h4>{{ item.cateName }}</h4>
                <ul>
                  <li
                    v-for="subItem in item.cateValueList"
                    :key="subItem.cateValue"
                    @click="handleChooseCate(index, subItem)"
                    :class="
                      checkedGoodsObj?.cateValsArr?.[index] === subItem.cateValue ? 'active' : ''
                    "
                  >
                    {{ subItem.cateValue }}
                  </li>
                </ul>
              </div>
            </div>
            <div class="sku_cover_bottom">
              <h4>购买数量</h4>
              <van-stepper
                v-model="goodsNum"
                theme="round"
                button-size="22"
                disable-input
                :max="checkedGoodsObj.currentStock"
              />
            </div>
            <div class="sku_cover_footer">
              <van-button round type="info" @click="confirmSkuModal">确认</van-button>
            </div>
          </div>
        </van-popup>
      </div>
      <div class="emulator-button"></div>
    </div>
  </div>
</template>
<script setup>
import { computed, onBeforeMount, ref } from 'vue'
import { queryGoodsSkuList } from '@/apis/common'
import { ElMessage } from 'element-plus'
const props = defineProps(['goodsInfoObj', 'detailImgStr', 'moreImgsrc'])
const goodsNum = ref(1)
console.log('props.goodsInfoObj', props.goodsInfoObj)
const goodsBanner = computed(() => {
  const _moreImg = props.goodsInfoObj[props.moreImgsrc]
  if (Array.isArray(_moreImg)) {
    return _moreImg.map((item) => ({ url: item?.fileUrl ? item.fileUrl : item }))
  } else if (typeof _moreImg === 'string') {
    return _moreImg.split(',').map((item) => ({ url: item?.fileUrl ? item.fileUrl : item }))
  }
})

const goodsDetailImg = computed(() => {
  const _detailImg = props.goodsInfoObj[props.detailImgStr]

  if (Array.isArray(_detailImg)) {
    return _detailImg.map((item) => ({ url: item?.fileUrl ? item.fileUrl : item }))
  } else if (typeof _detailImg === 'string') {
    return _detailImg.split(',').map((item) => ({ url: item?.fileUrl ? item.fileUrl : item }))
  }
})

const selectSku = ref({})
let skuList = ref([
  {
    cateName: '默认规格',
    cateValueList: [
      {
        cateValue: '默认规格',
        cateName: '规格'
      }
    ]
  }
])

let parcelSkuList = ref(
  props.goodsInfoObj.goodsType !== 2
    ? []
    : props.goodsInfoObj.childGoodsList.map((item) =>
        item.skuChooseStatus === 1
          ? {
              ...item,
              goodsSkuList:
                item.goodsSkuList !== null && item.goodsSkuList.length > 0
                  ? item.goodsSkuList.filter((key) => key.cateVals === item.cateVals)
                  : [
                      {
                        cateVals: item.cateVals,
                        skuId: item.skuId,
                        currentStock: item.skuStock
                      }
                    ]
            }
          : item
      )
)

const isShowSku = ref(false)

const checkedGoodsObj = ref({
  ...props.goodsInfoObj,
  cateVals: '默认规格',
  cateValsArr: ['默认规格'],
  currentStock: 0
})

const showRegion = ref(false)
const handleViewRegion = () => {
  showRegion.value = true
}
const type = ref()
const toggleSkuModal = (_type) => {
  type.value = _type
  isShowSku.value = true
  getGoodsSku()
}
const confirmSkuModal = () => {
  if (checkedGoodsObj.value.currentStock === 0) {
    ElMessage.error('库存不足')
    return
  }

  selectSku.value = checkedGoodsObj.value
  isShowSku.value = false
}

const setSingleSkuData = (goodsAttribute, _skuList) => {
  skuList.value = goodsAttribute.map((item) => {
    return {
      cateName: item.cateName,
      cateValueList: item.cateValueList.map((key, index) => ({
        cateValue: key,
        cateName: item.cateName
      }))
    }
  })

  goodsSkuList.value = _skuList
  const filterSkuList = _skuList.map((item) => ({
    ...item,
    cateValsArr: item.cateVals.split(','),
    cateValIndexsArr: item.cateValIndexs.split(',')
  }))
  if (filterSkuList?.length > 0 && !checkedGoodsObj.value.skuId) {
    checkedGoodsObj.value = filterSkuList[0]
  }
}
const goodsSkuList = ref([])
const getGoodsSku = () => {
  if (props.goodsInfoObj.goodsType === 2) {
    const _parcelSkuList = parcelSkuList.value || []
    if (_parcelSkuList.length > 0 && !checkedGoodsObj.value.checkList?.length) {
      const _checkList = _parcelSkuList.map((item) => ({
        ...item.goodsSkuList?.[0],
        goodsName: item.goodsName,
        skuNum: item.skuNum
      }))
      console.log('>>>> _checkList', _checkList)

      checkedGoodsObj.value = {
        currentStock: Math.min(..._checkList.map((item) => item.currentStock)),
        cateValsText: _checkList.map((item) => item.goodsName + '*' + item.cateVals).join('，'),
        checkList: _checkList
      }
    }
  } else {
    if (props.goodsInfoObj.mallGoodsId) {
      queryGoodsSkuList(props.goodsInfoObj.mallGoodsId).then((res) => {
        if (res.resCode === '200') {
          setSingleSkuData(res.data?.goodsAttribute || [], res.data?.skuList || [])
        }
      })
    } else {
      setSingleSkuData(props.goodsInfoObj?.cateList || [], props.goodsInfoObj?.goodsSkuList || [])
    }
  }
}
const selectGoodsSku = (v) => {
  checkedGoodsObj.value = v
}
//选择购买的商品单品规格
const handleChooseCate = (index, subItem) => {
  var checkItem = subItem
  const defaultCheckTextArr = checkedGoodsObj.value.cateValsArr

  if (defaultCheckTextArr.indexOf(checkItem.cateValue) === -1) {
    defaultCheckTextArr[index] = checkItem.cateValue

    const item = goodsSkuList.value.find((item) => item.cateVals === defaultCheckTextArr.join(','))

    console.log('check', item)

    selectGoodsSku({
      ...props.goodsInfoObj,
      ...item,
      cateValsArr: defaultCheckTextArr
    })
  }
}
//选择购买的商品组合品规格
const handleChooseParcelCate = (index, item, goodsInfo) => {
  const skuId = item.skuId
  console.log('>>>>skuId ', skuId, checkedGoodsObj.value?.checkList)

  if (checkedGoodsObj.value?.checkList.map((item) => item.skuId).indexOf(skuId) === -1) {
    const _checkList = checkedGoodsObj.value.checkList
    _checkList[index] = {
      ...goodsInfo,
      ...item
    }

    const obj = {
      currentStock: Math.min(..._checkList.map((item) => item.currentStock)),
      cateValsText: _checkList.map((item) => item.goodsName + item.cateVals).join('，'),
      checkList: _checkList
    }
    console.log('>>>> obj', obj)

    selectGoodsSku({
      ...goodsInfo,
      ...obj
    })
  }
}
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
}
</style>
<!-- Add "scoped" attribute to limit CSS to this component only -->
<style lang="scss" scoped>
.goodsDetail_box {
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
    background: #f5f5f5;
    border-radius: 3px;
    margin: 0 5px;
    min-height: 400px;
  }
  .emulator-button {
    border-radius: 100%;
    width: 30px;
    height: 30px;
    margin: 10px auto;
  }
  .banner {
    width: 100%;
    height: 400px;
    img {
      width: 100%;
      height: 400px !important;
    }
  }
  .goods_info_wrap {
    background: #fff;
    padding: 20px;
    border-radius: 0px 0px 15px 15px;
    h2 {
      color: #d80f21;
      line-height: 30px;
      letter-spacing: 1px;
      font-size: 24px;
      margin: 10px 0;
      img {
        width: 30px;
        vertical-align: middle;
      }
    }
    h3 {
      font-size: 16px;
      color: #333;
      line-height: 26px;
    }
    p {
      font-size: 14px;
      line-height: 20px;
      color: #999;
      margin-top: 10px;
      white-space: pre-line;
    }
    span {
      display: block;
      font-size: 14px;
      line-height: 20px;
      color: #d80f21;
      margin-top: 10px;
      white-space: pre-line;
    }
  }
  .goods_detail_center {
    background: #fff;
    padding: 0 20px;
    margin: 12px 0;
    border-radius: 15px;
    li {
      display: flex;
      justify-content: space-between;
      line-height: 50px;
      border-bottom: 1px solid #eeeeee;
      font-size: 14px;
      align-items: center;
      .right-icon {
        display: flex;
        align-items: center;
      }
      &:last-child {
        border-bottom: 0;
        p {
          &::before {
            display: inline-block;
            content: '';
            width: 5px;
            height: 5px;
            background: #f1373d;
            border-radius: 5px;
            margin-right: 10px;
            vertical-align: middle;
          }
        }
      }
      p {
        color: #333;
        width: 80%;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        span {
          margin-right: 20px;
        }
      }
      span {
        color: #999999;
        cursor: pointer;
      }
    }
  }
  .detail_pic_wrap {
    p {
      padding: 15px 20px;
      font-size: 14px;
    }
    .detail_pic {
      width: 100%;
      img {
        width: 100%;
        display: block;
      }
    }
  }
  .region_cover {
    padding: 0 20px;
    h4 {
      font-size: 18px;
      text-align: center;
      margin: 20px 0 30px;
    }
    ul {
      li {
        font-size: 14px;
        margin-bottom: 30px;
        p {
          margin-bottom: 15px;
          &::before {
            display: inline-block;
            content: '';
            width: 4px;
            height: 4px;
            background: #f1373d;
            border-radius: 0.05rem;
            margin-right: 0.1rem;
            vertical-align: middle;
          }
        }
        span {
          display: block;
          color: #666666;
          line-height: 30px;
        }
      }
    }
  }
  .sku_cover {
    padding: 15px;
    max-height: 70vh;
    overflow-y: auto;
    .sku_cover_top {
      padding: 8px;
      display: flex;
      margin-bottom: 20px;
      dt {
        width: 80px;
        height: 80px;
        // margin-right: 20px;
        img {
          width: 80px;
          height: 80px;
        }
      }
      dd {
        h3 {
          color: #d80f21;
          line-height: 40px;
          letter-spacing: 1px;
          font-size: 22px;
          margin: 8px 0;
          img {
            width: 30px;
            vertical-align: middle;
          }
        }
        p {
          font-size: 14px;
          color: #333;
        }
      }
    }
    .sku_cover_list {
      .sku_cover_item {
        margin-top: 20px;
        h4 {
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 15px;
        }
        ul {
          display: flex;
          flex-wrap: wrap;
          li {
            padding: 8px 16px;
            background: #f6f6f6;
            border-radius: 30px;
            font-size: 12px;
            line-height: 12px;
            margin-right: 24px;
            margin-bottom: 16px;
            box-sizing: border-box;
            cursor: pointer;
            &.active {
              border: 1px solid #cf9558;
              background: rgba(207, 149, 88, 0.14);
              color: #cf9558;
            }
            &.none {
              border: 1px dashed #cccccc;
              background: 0;
              color: #cccccc;
            }
            &:last-child {
              margin-right: 0;
            }
          }
        }
      }
    }
    .sku_cover_bottom {
      margin-top: 10px;
      display: flex;
      justify-content: space-between;
      padding-bottom: 120px;
      h4 {
        font-size: 14px;
        font-weight: 600;
      }
    }
  }
  .sellOutTips {
    position: sticky;
    bottom: 60px;
    left: 0;
    width: 100%;
    height: 40px;
    background: rgba(0, 0, 0, 0.46);
    text-align: center;
    color: #fff;
    font-size: 12px;
    line-height: 40px;
  }

  .sellOutTips2 {
    right: 0;
    bottom: 0;
    left: 0;
    height: 59px;
    border-top: 1px solid #ececec;
    padding: 0 10px;
    background-color: #fff;
    width: 100%;
    display: flex;
    align-items: center;
  }
  .goodsDetail_placehodler {
    width: 100%;
    height: 80px;
  }
}
</style>
