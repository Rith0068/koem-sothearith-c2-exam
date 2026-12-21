<script setup lang="ts">
import { useCart } from '../composables/useCart'

const {
    state,
    totalItems,
    totalPrice,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
} = useCart()

const formatPrice = (value: number) => `$${value.toFixed(2)}`
</script>

<template>
    <section class="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div class="mb-6 flex flex-wrap items-center justify-between gap-2">
            <h2 class="text-xl font-bold sm:text-2xl">Book cart</h2>
            <RouterLink to="/book" class="text-sm hover:text-indigo-600 sm:text-base">
                ← Continue shopping
            </RouterLink>
        </div>

        <!-- Empty cart -->
        <div v-if="!state.items.length" class="rounded border border-dashed px-4 py-12 text-center">
            <p class="font-bold">Your cart is empty</p>
            <p class="mt-1 text-sm text-gray-500">Add some books to get started.</p>
            <RouterLink
                to="/book"
                class="mt-4 inline-block rounded bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-700"
            >
                Browse books
            </RouterLink>
        </div>

        <div v-else class="grid gap-6 lg:grid-cols-3">
            <!-- Items -->
            <ul class="divide-y rounded border lg:col-span-2">
                <li v-for="item in state.items" :key="item.id" class="flex gap-4 p-4">
                    <div
                        class="flex h-24 w-16 shrink-0 items-center justify-center rounded bg-gray-100 text-xs text-gray-400"
                    >
                        Cover
                    </div>

                    <div class="flex min-w-0 flex-1 flex-col">
                        <div class="flex items-start justify-between gap-3">
                            <div class="min-w-0">
                                <p class="truncate font-bold">{{ item.title }}</p>
                                <p class="truncate text-sm text-gray-500">{{ item.author }}</p>
                                <p class="text-sm text-gray-500">{{ formatPrice(item.price) }} each</p>
                            </div>
                            <button
                                type="button"
                                class="text-sm text-red-500 hover:underline"
                                @click="removeFromCart(item.id)"
                            >
                                Remove
                            </button>
                        </div>

                        <div class="mt-auto flex items-center justify-between pt-3">
                            <div class="flex items-center rounded border">
                                <button
                                    type="button"
                                    class="px-3 py-1 hover:bg-gray-100"
                                    :aria-label="`Decrease quantity of ${item.title}`"
                                    @click="decreaseQuantity(item.id)"
                                >
                                    −
                                </button>
                                <span class="min-w-[2rem] text-center text-sm" aria-live="polite">
                                    {{ item.quantity }}
                                </span>
                                <button
                                    type="button"
                                    class="px-3 py-1 hover:bg-gray-100"
                                    :aria-label="`Increase quantity of ${item.title}`"
                                    @click="increaseQuantity(item.id)"
                                >
                                    +
                                </button>
                            </div>

                            <span class="font-bold text-green-500">
                                {{ formatPrice(item.price * item.quantity) }}
                            </span>
                        </div>
                    </div>
                </li>
            </ul>

            <!-- Summary -->
            <aside class="h-fit rounded border p-4 lg:sticky lg:top-4">
                <h3 class="mb-4 font-bold">Order summary</h3>

                <div class="flex items-center justify-between text-sm text-gray-500">
                    <span>Total books</span>
                    <span>{{ totalItems }}</span>
                </div>
                <div class="mt-2 flex items-center justify-between text-lg font-bold">
                    <span>Total price</span>
                    <span>{{ formatPrice(totalPrice) }}</span>
                </div>

                <div class="mt-4 flex flex-col gap-3">
                    <button
                        type="button"
                        class="rounded bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-700"
                    >
                        Checkout
                    </button>
                    <button
                        type="button"
                        class="rounded border px-4 py-2 text-sm hover:bg-gray-100"
                        @click="clearCart"
                    >
                        Clear cart
                    </button>
                </div>
            </aside>
        </div>
    </section>
</template>