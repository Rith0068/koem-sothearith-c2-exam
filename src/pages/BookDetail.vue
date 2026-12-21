<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useBooks } from '../composables/useBooks'
import { useCart } from '../composables/useCart'

const route = useRoute()
const { books, getBookById } = useBooks()
const { addToCart, increaseQuantity, decreaseQuantity, removeFromCart, quantityInCart } = useCart()

// Recomputes if the id in the URL changes (e.g. clicking a related book)
const book = computed(() => getBookById(Number(route.params.id)))
const quantity = computed(() => (book.value ? quantityInCart(book.value.id) : 0))

// Other books in the same category
const related = computed(() =>
    books.filter((b) => b.category === book.value?.category && b.id !== book.value?.id).slice(0, 4)
)

const formatPrice = (value: number) => `$${value.toFixed(2)}`
</script>

<template>
    <section class="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <RouterLink to="/book" class="text-sm hover:text-indigo-600 sm:text-base">
            ← Back to books
        </RouterLink>

        <!-- Not found -->
        <div v-if="!book" class="mt-6 rounded border border-dashed px-4 py-12 text-center">
            <p class="font-bold">Book not found</p>
            <p class="mt-1 text-sm text-gray-500">This book doesn't exist or was removed.</p>
            <RouterLink
                to="/book"
                class="mt-4 inline-block rounded bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-700"
            >
                Browse books
            </RouterLink>
        </div>

        <template v-else>
            <div class="mt-6 grid gap-8 md:grid-cols-5">
                <!-- Cover -->
                <div
                    class="flex h-72 items-center justify-center rounded bg-gray-100 text-gray-400 md:col-span-2 md:h-96"
                >
                    Cover
                </div>

                <!-- Info -->
                <div class="flex flex-col md:col-span-3">
                    <span class="w-fit rounded bg-gray-100 px-2 py-1 text-xs text-gray-500">
                        {{ book.category }}
                    </span>

                    <h1 class="mt-3 text-2xl font-bold sm:text-3xl">{{ book.title }}</h1>
                    <p class="mt-1 text-gray-500">by {{ book.author }}</p>

                    <p class="mt-4 text-2xl font-bold text-green-500">{{ formatPrice(book.price) }}</p>

                    <p class="mt-4 text-gray-600">
                        {{ book.description ?? 'No description available for this book yet.' }}
                    </p>

                    <!-- Actions -->
                    <div class="mt-6 flex flex-wrap items-center gap-3">
                        <button
                            v-if="!quantity"
                            type="button"
                            class="rounded bg-indigo-600 px-6 py-2 text-white hover:bg-indigo-700"
                            @click="addToCart(book)"
                        >
                            Add to cart
                        </button>

                        <template v-else>
                            <div class="flex items-center rounded border">
                                <button
                                    type="button"
                                    class="px-4 py-2 hover:bg-gray-100"
                                    :aria-label="`Decrease quantity of ${book.title}`"
                                    @click="decreaseQuantity(book.id)"
                                >
                                    −
                                </button>
                                <span class="min-w-[2.5rem] text-center" aria-live="polite">{{ quantity }}</span>
                                <button
                                    type="button"
                                    class="px-4 py-2 hover:bg-gray-100"
                                    :aria-label="`Increase quantity of ${book.title}`"
                                    @click="increaseQuantity(book.id)"
                                >
                                    +
                                </button>
                            </div>

                            <button
                                type="button"
                                class="text-sm text-red-500 hover:underline"
                                @click="removeFromCart(book.id)"
                            >
                                Remove
                            </button>

                            <RouterLink
                                to="/cart"
                                class="rounded border px-4 py-2 text-sm hover:bg-gray-100"
                            >
                                Go to cart
                            </RouterLink>
                        </template>
                    </div>

                    <p v-if="quantity" class="mt-3 text-sm text-gray-500">
                        {{ quantity }} in cart · {{ formatPrice(book.price * quantity) }}
                    </p>
                </div>
            </div>

            <!-- Related -->
            <div v-if="related.length" class="mt-12">
                <h2 class="mb-4 text-xl font-bold">More in {{ book.category }}</h2>
                <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <RouterLink
                        v-for="item in related"
                        :key="item.id"
                        :to="`/book/${item.id}`"
                        class="rounded border p-4 hover:border-indigo-600"
                    >
                        <div class="mb-3 flex h-32 items-center justify-center rounded bg-gray-100 text-gray-400">
                            Cover
                        </div>
                        <p class="truncate font-bold">{{ item.title }}</p>
                        <p class="truncate text-sm text-gray-500">{{ item.author }}</p>
                        <p class="mt-1 font-bold text-green-500">{{ formatPrice(item.price) }}</p>
                    </RouterLink>
                </div>
            </div>
        </template>
    </section>
</template>