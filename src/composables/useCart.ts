import { reactive, computed, watch } from 'vue'

export interface Book {
    id: number
    title: string
    author: string
    price: number
    category: string
    description?: string
}

export interface CartItem extends Book {
    quantity: number
}

const STORAGE_KEY = 'bookspace-cart'

function load(): CartItem[] {
    try {
        const raw = localStorage.getItem(STORAGE_KEY)
        return raw ? (JSON.parse(raw) as CartItem[]) : []
    } catch {
        return []
    }
}

const state = reactive<{ items: CartItem[] }>({
    items: load(),
})

// Save the cart so a page refresh doesn't empty it
watch(
    () => state.items,
    (items) => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
        } catch {
            /* storage unavailable, ignore */
        }
    },
    { deep: true }
)

// Total number of books (sum of all quantities)
const totalItems = computed(() => state.items.reduce((sum, i) => sum + i.quantity, 0))

// Total price, calculated in cents to avoid floating point errors
const totalPrice = computed(
    () => state.items.reduce((sum, i) => sum + Math.round(i.price * 100) * i.quantity, 0) / 100
)

export function useCart() {
    function addToCart(book: Book) {
        const item = state.items.find((i) => i.id === book.id)
        if (item) item.quantity++
        else state.items.push({ ...book, quantity: 1 })
    }

    function increaseQuantity(id: number) {
        const item = state.items.find((i) => i.id === id)
        if (item) item.quantity++
    }

    function decreaseQuantity(id: number) {
        const item = state.items.find((i) => i.id === id)
        if (!item) return
        if (item.quantity > 1) item.quantity--
        else removeFromCart(id)
    }

    function removeFromCart(id: number) {
        state.items = state.items.filter((i) => i.id !== id)
    }

    function clearCart() {
        state.items = []
    }

    function quantityInCart(id: number): number {
        return state.items.find((i) => i.id === id)?.quantity ?? 0
    }

    return {
        state,
        totalItems,
        totalPrice,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        clearCart,
        quantityInCart,
    }
}