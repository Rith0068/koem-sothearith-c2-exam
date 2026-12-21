import type { Book } from './useCart'

// Books 5-9 are the same placeholder title, so they share one description.
// Give each its own text when you have real data.
const astarDescription =
    'Astar follows a young dreamer who sets out to chase a distant light, and finds that the journey teaches more than the destination. A gentle, hopeful story about curiosity, courage, and finding your own path.'

const books: Book[] = [
    {
        id: 1,
        title: 'The Great Gatsby',
        author: 'F. Scott Fitzgerald',
        price: 12.99,
        category: 'Life Stories',
        description:
            'A portrait of the Jazz Age told through the mysterious millionaire Jay Gatsby and his obsession with the past.',
    },
    {
        id: 2,
        title: 'To Kill a Mockingbird',
        author: 'Harper Lee',
        price: 14.5,
        category: 'Growth & Lifestyle',
        description:
            'A young girl in the American South watches her father defend a man unjustly accused, and learns about courage and prejudice.',
    },
    {
        id: 3,
        title: '1984',
        author: 'George Orwell',
        price: 11.99,
        category: 'Society & Ideas',
        description:
            'A chilling story of surveillance, propaganda, and the struggle to think freely under a totalitarian regime.',
    },
    {
        id: 4,
        title: 'Pride and Prejudice',
        author: 'Jane Austen',
        price: 9.99,
        category: 'Technical & Visual',
        description:
            'Elizabeth Bennet and Mr. Darcy navigate class, family, and first impressions in this witty classic of manners.',
    },
    { id: 5, title: 'Astar', author: 'Tearith', price: 100, category: 'Life Stories', description: astarDescription },
    { id: 6, title: 'Astar', author: 'Tearith', price: 100, category: 'Life Stories', description: astarDescription },
    { id: 7, title: 'Astar', author: 'Tearith', price: 100, category: 'Life Stories', description: astarDescription },
    { id: 8, title: 'Astar', author: 'Tearith', price: 100, category: 'Life Stories', description: astarDescription },
    { id: 9, title: 'Astar', author: 'Tearith', price: 100, category: 'Life Stories', description: astarDescription },
]

export function useBooks() {
    function getBookById(id: number): Book | undefined {
        return books.find((b) => b.id === id)
    }

    return { books, getBookById }
}