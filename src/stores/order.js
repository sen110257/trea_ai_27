import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useOrderStore = defineStore('order', () => {
  const orders = ref([])
  const favorites = ref([])

  function initOrders() {
    const stored = localStorage.getItem('orders')
    if (stored) {
      orders.value = JSON.parse(stored)
    }
    const storedFav = localStorage.getItem('favorites')
    if (storedFav) {
      favorites.value = JSON.parse(storedFav)
    }
  }

  function addOrder(order) {
    const newOrder = {
      ...order,
      id: Date.now(),
      status: 'pending',
      createTime: new Date().toISOString()
    }
    orders.value.unshift(newOrder)
    localStorage.setItem('orders', JSON.stringify(orders.value))
    return newOrder
  }

  function toggleFavorite(player) {
    const index = favorites.value.findIndex(f => f.id === player.id)
    if (index > -1) {
      favorites.value.splice(index, 1)
    } else {
      favorites.value.push(player)
    }
    localStorage.setItem('favorites', JSON.stringify(favorites.value))
  }

  function isFavorite(playerId) {
    return favorites.value.some(f => f.id === playerId)
  }

  function getOrdersByStatus(status) {
    if (status === 'all') return orders.value
    return orders.value.filter(o => o.status === status)
  }

  return {
    orders,
    favorites,
    initOrders,
    addOrder,
    toggleFavorite,
    isFavorite,
    getOrdersByStatus
  }
})
