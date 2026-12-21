<script setup lang="ts">
const links = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact us' },
    { to: '/book', label: 'Book list' },
]
</script>

<template>
    <footer class="border-t">
        <div
            class="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-6 text-center sm:px-6 md:flex-row md:justify-between md:gap-6 md:py-4 md:text-left lg:px-8"
        >
            <RouterLink to="/" class="font-bold">
                <h5>Bo<span class="text-green-500">O</span>k<span class="text-blue-500">s</span>p<span class="text-green-500">a</span>ce</h5>
            </RouterLink>

            <nav class="flex flex-wrap justify-center gap-x-6 gap-y-2">
                <RouterLink
                    v-for="link in links"
                    :key="link.to"
                    :to="link.to"
                    class="hover:text-indigo-600"
                >
                    {{ link.label }}
                </RouterLink>
            </nav>

            <p class="text-xs text-gray-500 sm:text-sm">© 2026 Bookspace. All rights reserved.</p>
        </div>
    </footer>
</template>