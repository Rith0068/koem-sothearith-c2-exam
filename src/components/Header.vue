<script setup lang="ts">
import { ref } from 'vue'
import { useCart } from '../composables/useCart'

const { totalItems } = useCart()

const open = ref(false)

const links = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact us' },
    { to: '/book', label: 'Book list' },
]
</script>

<template>
    <nav class="relative border-b">
        <div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
            <!-- Logo -->
            <RouterLink to="/" class="font-bold">
                <h5>Bo<span class="text-green-500">O</span>k<span class="text-blue-500">s</span>p<span class="text-green-500">a</span>ce</h5>
            </RouterLink>

            <!-- Desktop links -->
            <div class="hidden gap-6 md:flex">
                <RouterLink
                    v-for="link in links"
                    :key="link.to"
                    :to="link.to"
                    class="hover:text-indigo-600"
                >
                    {{ link.label }}
                </RouterLink>
            </div>

            <!-- Desktop cart + auth -->
            <div class="hidden items-center gap-4 md:flex">
                <RouterLink to="/cart" class="flex items-center gap-1 hover:text-indigo-600">
                    Cart
                    <span
                        v-if="totalItems"
                        class="rounded-full bg-indigo-600 px-1.5 py-0.5 text-xs font-bold text-white"
                    >
                        {{ totalItems }}
                    </span>
                </RouterLink>
                <a href="/login" class="hover:text-indigo-600">Log in</a>
                <a href="/signup" class="rounded bg-indigo-600 px-4 py-1 text-white hover:bg-indigo-700">Sign up</a>
            </div>

            <!-- Mobile toggle -->
            <button
                type="button"
                class="rounded p-2 hover:bg-gray-100 md:hidden"
                :aria-expanded="open"
                aria-controls="mobile-menu"
                aria-label="Toggle menu"
                @click="open = !open"
            >
                <svg v-if="!open" class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
                <svg v-else class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" d="M6 6l12 12M6 18L18 6" />
                </svg>
            </button>
        </div>

        <!-- Mobile menu -->
        <div
            v-show="open"
            id="mobile-menu"
            class="absolute inset-x-0 top-full z-50 border-b bg-white px-4 pb-4 shadow-md sm:px-6 md:hidden"
        >
            <div class="flex flex-col">
                <RouterLink
                    v-for="link in links"
                    :key="link.to"
                    :to="link.to"
                    class="border-b py-3 hover:text-indigo-600"
                    @click="open = false"
                >
                    {{ link.label }}
                </RouterLink>

                <RouterLink
                    to="/cart"
                    class="flex items-center justify-between border-b py-3 hover:text-indigo-600"
                    @click="open = false"
                >
                    Cart
                    <span
                        v-if="totalItems"
                        class="rounded-full bg-indigo-600 px-2 py-0.5 text-xs font-bold text-white"
                    >
                        {{ totalItems }}
                    </span>
                </RouterLink>
            </div>

            <div class="mt-4 flex gap-3">
                <a
                    href="/login"
                    class="flex-1 rounded border px-4 py-2 text-center hover:bg-gray-100"
                    @click="open = false"
                >
                    Log in
                </a>
                <a
                    href="/signup"
                    class="flex-1 rounded bg-indigo-600 px-4 py-2 text-center text-white hover:bg-indigo-700"
                    @click="open = false"
                >
                    Sign up
                </a>
            </div>
        </div>
    </nav>
</template>