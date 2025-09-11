import { defineStore } from 'pinia'
import { ref } from 'vue'

const useTagsView = defineStore('tagsView', () => {
  const visitedViews = ref([])
  const cachedViews = ref([])
  const isReload = ref(true)

  const addVisitedView = (view) => {
    if (visitedViews.value.some((v) => v?.path === view?.path)) return
    visitedViews.value = [
      ...visitedViews.value,
      Object.assign({}, view, {
        title: view.meta.title || 'no-name'
      })
    ]
  }

  const addCachedView = (view) => {
    if (cachedViews.value.includes(view.name)) return
    if (!view.meta.noCache) {
      cachedViews.value = [...cachedViews.value, view.name]
    }
  }

  const delVisitedView = (view) => {
    for (const [i, v] of visitedViews.value.entries()) {
      if (v?.path === view?.path) {
        visitedViews.value.splice(i, 1)
        visitedViews.value = [...visitedViews.value]
        break
      }
    }
  }

  const delCachedView = (view) => {
    const index = cachedViews.value.indexOf(view.name)
    index > -1 && cachedViews.value.splice(index, 1)
  }

  const delOthersVisitedViews = (view) => {
    visitedViews.value = visitedViews.value.filter((v) => {
      return v.meta.affix || v.path === view.path
    })
  }

  const delOthersCachedViews = (view) => {
    const index = cachedViews.value.indexOf(view.name)
    if (index > -1) {
      cachedViews.value = cachedViews.value.slice(index, index + 1)
    } else {
      // if index = -1, there is no cached tags
      cachedViews.value = []
    }
  }

  const delAllVisitedViews = (state) => {
    // keep affix tags
    const affixTags = visitedViews.value.filter((tag) => tag.meta.affix)
    visitedViews.value = affixTags
  }

  const delAllCachedViews = (state) => {
    cachedViews.value = []
  }

  const updateVisitedView = (view) => {
    for (let v of visitedViews.value) {
      if (v.path === view.path) {
        v = Object.assign(v, view)
        break
      }
    }
  }

  const delOtherViews = (path) => {
    visitedViews.value = visitedViews.value.filter((item) => {
      return item.path === path || item.meta.affix
    })
    cachedViews.value = visitedViews.value.filter((item) => {
      return item.path === path || item.meta.affix
    })
  }
  const addView = (view) => {
    addVisitedView(view)
    addCachedView(view)
  }

  const delView = (view) => {
    delVisitedView(view)
    delCachedView(view)
  }

  const delOthersViews = (view) => {
    delOthersVisitedViews(view)
    delOthersCachedViews(view)
  }

  const delAllViews = (view) => {
    delAllVisitedViews(view)
    delAllCachedViews(view)
  }

  const setReload = () => {
    isReload.value = false
    setTimeout(() => {
      isReload.value = true
    }, 50)
  }

  return {
    delOtherViews,
    addView,
    delView,
    delOthersViews,
    delAllViews,
    visitedViews,
    cachedViews,
    addVisitedView,
    addCachedView,
    delAllVisitedViews,
    delAllCachedViews,
    delVisitedView,
    delCachedView,
    delOthersCachedViews,
    delOthersVisitedViews,
    updateVisitedView,
    // 刷新
    isReload,
    setReload
  }
})

export default useTagsView
