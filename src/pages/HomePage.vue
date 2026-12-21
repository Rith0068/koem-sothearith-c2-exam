<script setup lang="ts">
import BookList from '../components/Book-list.vue'
</script>

<template>
    <section class="border-b px-5 py-16 text-center">
        <h1 class="text-4xl font-bold">
            Welcome to Bo<span class="text-green-500">O</span>k<span class="text-blue-500">s</span>p<span class="text-green-500">a</span>ce
        </h1>
        <p class="mx-auto mt-4 max-w-xl text-gray-500">
            Your friendly online bookstore. Discover new stories, find old favorites,
            and enjoy reading at a fair price.
        </p>
        <div class="mt-8 flex justify-center gap-4">
            <RouterLink to="/book" class="rounded bg-indigo-600 px-6 py-2 text-white hover:bg-indigo-700">Browse books</RouterLink>
            <RouterLink to="/about" class="rounded border px-6 py-2 hover:text-indigo-600">Learn more</RouterLink>
        </div>
    </section>

    <BookList title="Featured books" :limit="4" show-view-all />
</template>