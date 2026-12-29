// [Admin Req 2, 7] ข้อมูลจำลอง (Mock Data) ของหมวดหมู่และบทความในหน้า Admin ตาม Figma

// [Admin Req 7] Type ของหมวดหมู่ 1 รายการ
export type Category = {
  id: number
  name: string
}

// [Admin Req 2] สถานะของบทความ มีได้แค่ 2 ค่านี้ (Union Type)
export type ArticleStatus = 'draft' | 'published'

// [Admin Req 2] Type ของบทความ 1 รายการ
export type Article = {
  id: number
  image: string // URL หรือ Data URL ของรูป thumbnail ('' = ยังไม่มีรูป)
  // เก็บ id แทนชื่อหมวดหมู่ เมื่อแก้ชื่อหมวดหมู่แล้วบทความจะแสดงชื่อใหม่ทันที (null = ยังไม่ได้เลือก)
  categoryId: number | null
  author: string
  title: string
  introduction: string
  content: string
  status: ArticleStatus
}

// [Admin Req 3, 5] ข้อมูลที่กรอกในฟอร์มบทความ: ตัด (Omit) field ที่ระบบกำหนดให้เองออก
export type ArticleFormData = Omit<Article, 'id' | 'author' | 'status'>

export const mockCategories: Category[] = [
  { id: 1, name: 'Cat' },
  { id: 2, name: 'General' },
  { id: 3, name: 'Inspiration' },
]

// รูปทั้งหมดอยู่ที่เดียวกับรูปบทความในหน้า Landing Page
const IMAGE_BASE_URL = 'https://res.cloudinary.com/dcbpjtd1r/image/upload'

export const mockArticles: Article[] = [
  {
    id: 1,
    image: `${IMAGE_BASE_URL}/v1728449771/my-blog-post/e739huvlalbfz9eynysc.jpg`,
    categoryId: 1,
    author: 'Thompson P.',
    title: 'Understanding Cat Behavior: Why Your Feline Friend Acts the Way They Do',
    introduction: 'Learn what your cat is telling you through its everyday habits and body language.',
    content:
      '## 1. Kneading\n\nCats knead soft surfaces when they feel safe and relaxed.\n\n## 2. Scratching\n\nScratching keeps claws healthy and marks territory.',
    status: 'published',
  },
  {
    id: 2,
    image: `${IMAGE_BASE_URL}/v1728449771/my-blog-post/gsutzgam24abrvgee9r4.jpg`,
    categoryId: 1,
    author: 'Thompson P.',
    title: 'The Fascinating World of Cats: Why We Love Our Furry Friends',
    introduction: 'Cats have captivated human hearts for thousands of years. What makes them so special?',
    content:
      "## 1. Independent Yet Affectionate\n\nOne of the most remarkable traits of cats is their balance between independence and affection.\n\n## 2. Playful Personalities\n\nCats are naturally curious and playful. From kittens to adults, they enjoy engaging with toys, climbing furniture, or chasing after imaginary prey.\n\n## 3. Communication Through Body Language\n\nCats are master communicators, though they do so in subtle ways. Understanding a cat's body language can deepen the bond between you and your pet.",
    status: 'published',
  },
  {
    id: 3,
    image: `${IMAGE_BASE_URL}/v1728449771/my-blog-post/zzye4nxfm3pmh81z7hni.jpg`,
    categoryId: 2,
    author: 'Thompson P.',
    title: "Finding Motivation: How to Stay Inspired Through Life's Challenges",
    introduction: 'Simple ways to keep going when life gets difficult.',
    content:
      '## 1. Start Small\n\nSmall steps build momentum.\n\n## 2. Celebrate Progress\n\nNotice how far you have come, not only what is left to do.',
    status: 'published',
  },
  {
    id: 4,
    image: `${IMAGE_BASE_URL}/v1728449771/my-blog-post/e739huvlalbfz9eynysc.jpg`,
    categoryId: 1,
    author: 'Thompson P.',
    title: "The Science of the Cat's Purr: How It Benefits Cats and Humans Alike",
    introduction: 'Discover why cats purr and why the sound feels so comforting to us.',
    content:
      '## 1. Why Cats Purr\n\nCats often purr when they are content, and sometimes to soothe themselves.\n\n## 2. A Calming Sound\n\nMany people find the gentle sound of purring relaxing.',
    status: 'published',
  },
  {
    id: 5,
    image: `${IMAGE_BASE_URL}/v1728449771/my-blog-post/koydfh6jpmzhtxvwein3.jpg`,
    categoryId: 1,
    author: 'Thompson P.',
    title: 'Top 10 Health Tips to Keep Your Cat Happy and Healthy',
    introduction: 'Practical everyday tips for taking good care of your cat.',
    content:
      '## 1. Fresh Water\n\nKeep clean water available at all times.\n\n## 2. Regular Checkups\n\nVisit the vet regularly, even when your cat seems healthy.',
    status: 'published',
  },
  {
    id: 6,
    image: `${IMAGE_BASE_URL}/v1728449771/my-blog-post/g8qpepvgnz6gioylyhrz.jpg`,
    categoryId: 3,
    author: 'Thompson P.',
    title: 'Unlocking Creativity: Simple Habits to Spark Inspiration Daily',
    introduction: 'Small daily habits that help new ideas appear.',
    content:
      '## 1. Take a Walk\n\nA change of scenery gives your mind room to wander.\n\n## 2. Write It Down\n\nKeep a notebook close and capture ideas as they come.',
    status: 'published',
  },
]
