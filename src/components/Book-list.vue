<script setup lang="ts">
import { ref, computed } from 'vue'
import { useCart } from '../composables/useCart'
import { useBooks } from '../composables/useBooks'

const props = withDefaults(
    defineProps<{
        title?: string
        limit?: number
        showViewAll?: boolean
    }>(),
    {
        title: 'Book list',
        limit: undefined,
        showViewAll: false,
    }
)

const { totalItems, addToCart, quantityInCart } = useCart()
const { books } = useBooks()

/* ---------- Search + filter ---------- */
const search = ref('')
const selectedCategory = ref('All')

const categories = computed(() => ['All', ...new Set(books.map((b) => b.category))])

const filteredBooks = computed(() => {
    const query = search.value.trim().toLowerCase()

    const result = books.filter((book) => {
        const matchesCategory =
            selectedCategory.value === 'All' || book.category === selectedCategory.value

        const matchesSearch =
            !query ||
            book.title.toLowerCase().includes(query) ||
            book.author.toLowerCase().includes(query)

        return matchesCategory && matchesSearch
    })

    return props.limit ? result.slice(0, props.limit) : result
})

const hasActiveFilters = computed(
    () => search.value.trim() !== '' || selectedCategory.value !== 'All'
)

function clearFilters() {
    search.value = ''
    selectedCategory.value = 'All'
}

const formatPrice = (value: number) => `$${value.toFixed(2)}`
</script>

<template>
    <section class="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div class="mb-6 flex flex-wrap items-center justify-between gap-2">
            <h2 class="text-xl font-bold sm:text-2xl">{{ title }}</h2>

            <div class="flex items-center gap-4">
                <RouterLink
                    v-if="showViewAll"
                    to="/book"
                    class="text-sm hover:text-indigo-600 sm:text-base"
                >
                    View all
                </RouterLink>

                <RouterLink
                    to="/cart"
                    class="flex items-center gap-2 rounded border px-3 py-2 text-sm hover:bg-gray-100"
                    aria-label="Go to cart"
                >
                    <svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.3 2.3a1 1 0 00.7 1.7H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                        />
                    </svg>
                    Cart
                    <span
                        class="min-w-[1.5rem] rounded-full bg-indigo-600 px-1.5 py-0.5 text-center text-xs font-bold text-white"
                    >
                        {{ totalItems }}
                    </span>
                </RouterLink>
            </div>
        </div>

        <!-- Search + filter -->
        <div class="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
                v-model="search"
                type="search"
                placeholder="Search by title or author..."
                aria-label="Search books by title or author"
                class="w-full rounded border px-3 py-2 text-sm focus:border-indigo-600 focus:outline-none focus:ring-1 focus:ring-indigo-600 sm:flex-1"
            />

            <select
                v-model="selectedCategory"
                aria-label="Filter by category"
                class="w-full rounded border bg-white px-3 py-2 text-sm focus:border-indigo-600 focus:outline-none focus:ring-1 focus:ring-indigo-600 sm:w-56"
            >
                <option v-for="category in categories" :key="category" :value="category">
                    {{ category === 'All' ? 'All categories' : category }}
                </option>
            </select>

            <button
                v-if="hasActiveFilters"
                type="button"
                class="rounded border px-3 py-2 text-sm hover:bg-gray-100"
                @click="clearFilters"
            >
                Clear
            </button>
        </div>

        <p class="mb-4 text-sm text-gray-500" aria-live="polite">
            Showing {{ filteredBooks.length }} of {{ books.length }} books
        </p>

        <!-- Results -->
        <div
            v-if="filteredBooks.length"
            class="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4"
        >
            <div
                v-for="book in filteredBooks"
                :key="book.id"
                class="flex flex-col rounded border p-4"
            >
                <RouterLink
                    :to="`/book/${book.id}`"
                    class="mb-4 flex h-48 items-center justify-center rounded bg-gray-100 text-gray-400 sm:h-40"
                    :aria-label="`View details for ${book.title}`"
                >
                    Cover
                </RouterLink>

                <h3 class="font-bold leading-snug">
                    <RouterLink :to="`/book/${book.id}`" class="hover:text-indigo-600">
                        {{ book.title }}
                    </RouterLink>
                </h3>

                <div class="mt-1 flex flex-col gap-1 text-sm text-gray-500 sm:flex-row sm:justify-between sm:gap-4">
                    <p class="truncate">{{ book.author }}</p>
                    <p class="truncate sm:text-right">{{ book.category }}</p>
                </div>

                <div class="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
                    <span class="font-bold text-green-500">{{ formatPrice(book.price) }}</span>
                    <div class="flex gap-2 sm:gap-3">
                        <RouterLink
                            :to="`/book/${book.id}`"
                            class="rounded border px-3 py-1 text-sm hover:bg-gray-100"
                        >
                            View
                        </RouterLink>
                        <button
                            type="button"
                            class="rounded bg-indigo-600 px-3 py-1 text-sm text-white hover:bg-indigo-700"
                            @click="addToCart(book)"
                        >
                            {{ quantityInCart(book.id) ? `Add (${quantityInCart(book.id)})` : 'Add' }}
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- Empty state -->
        <div v-else class="rounded border border-dashed px-4 py-12 text-center">
            <p class="font-bold">No books found</p>
            <p class="mt-1 text-sm text-gray-500">
                <template v-if="search.trim() && selectedCategory !== 'All'">
                    Nothing matches "{{ search.trim() }}" in {{ selectedCategory }}.
                </template>
                <template v-else-if="search.trim()">
                    Nothing matches "{{ search.trim() }}".
                </template>
                <template v-else>
                    There are no books in {{ selectedCategory }} yet.
                </template>
            </p>
            <button
                type="button"
                class="mt-4 rounded bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-700"
                @click="clearFilters"
            >
                Clear filters
            </button>
        </div>
    </section>
</template>