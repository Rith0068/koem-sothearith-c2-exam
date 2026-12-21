import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../pages/HomePage.vue'
import BookPage from '../pages/BookPage.vue'
import BookDetail from '../pages/BookDetail.vue'
import BookCart from '../pages/BookCart.vue'

const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/', name: 'home', component: HomePage },
        { path: '/book', name: 'book', component: BookPage },
        { path: '/book/:id', name: 'book-detail', component: BookDetail },
        { path: '/cart', name: 'cart', component: BookCart },
    ],
    // Start each page at the top when navigating
    scrollBehavior: () => ({ top: 0 }),
})

export default router