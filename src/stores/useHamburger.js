import { defineStore } from 'pinia'
import { ref } from 'vue'

const useHamburger = defineStore('hamburger', () => {
  const isCollapse = ref(
    localStorage.getItem('isCollapse')
      ? localStorage.getItem('isCollapse') !== 'true'
        ? true
        : false
      : true
  )

  const toggleHamburger = () => {
    isCollapse.value = !isCollapse.value
    localStorage.setItem('isCollapse', !isCollapse.value)
  }

  return { isCollapse, toggleHamburger }
})

export default useHamburger
