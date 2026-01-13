import type { BlogPost } from './types';
import { placeholderImages } from './placeholder-images';

function findImage(id: string) {
    const image = placeholderImages.find(img => img.id === id);
    if (!image) {
        console.warn(`Image with id ${id} not found. Using default.`);
        return { src: 'https://picsum.photos/seed/default/800/600', hint: 'default image' };
    }
    return { src: image.imageUrl, hint: image.imageHint };
}

// This is mock data. In a real application, you would fetch this from a CMS or database.
const posts: BlogPost[] = [
  {
    slug: 'the-healing-power-of-clay',
    title: 'The Healing Power of Clay: An Introduction to Pottery in OT',
    author: 'Dr. Evelyn Reed',
    date: '2024-07-15',
    excerpt: 'Discover how the tactile art of pottery can be a powerful tool in occupational therapy, helping to improve fine motor skills and emotional expression.',
    content: `
<p class="leading-relaxed">In the world of occupational therapy, we are always seeking innovative and engaging methods to help individuals achieve their functional goals. One such method, which has stood the test of time, is the art of pottery. The simple act of working with clay can have profound therapeutic benefits, touching on physical, cognitive, and emotional domains.</p>
<h3 class="font-headline text-2xl mt-6 mb-4 font-semibold">Improving Motor Skills and Strength</h3>
<p class="leading-relaxed">Working with clay is a fantastic way to improve fine and gross motor skills. The process of kneading, rolling, and shaping the clay requires significant hand and finger strength. For individuals recovering from injuries or those with developmental delays, these activities can help build dexterity, coordination, and strength in a fun and non-clinical way.</p>
<ul class="list-disc list-inside my-4 space-y-2">
  <li><strong>Pinching:</strong> Strengthens the pincer grasp.</li>
  <li><strong>Rolling:</strong> Improves bilateral coordination.</li>
  <li><strong>Kneading:</strong> Enhances wrist and forearm strength.</li>
</ul>
<h3 class="font-headline text-2xl mt-6 mb-4 font-semibold">A Sensory Experience</h3>
<p class="leading-relaxed">The tactile nature of clay provides a rich sensory experience. Its cool, smooth, and malleable texture can be incredibly calming and grounding for individuals with sensory processing disorders or those experiencing anxiety. It allows for sensory exploration in a controlled and predictable environment, helping to regulate the nervous system.</p>
<p class="leading-relaxed">As therapists, we can guide our clients to focus on the sensations—the feel of the clay, the pressure of their hands, the temperature changes—as a mindfulness practice. This can be a powerful tool for self-regulation and emotional-awareness.</p>
    `,
    image: findImage('blog-1'),
    sources: ['American Occupational Therapy Association. (2020). OT Practice Framework.'],
  },
  {
    slug: 'gardening-for-the-mind',
    title: 'Gardening for the Mind: Cultivating Wellness Through Horticulture',
    author: 'Leo Kim',
    date: '2024-06-28',
    excerpt: 'Horticultural therapy uses gardening to promote well-being. This post explores how digging in the dirt can help improve cognitive function, reduce stress, and foster a sense of purpose.',
    content: `
<p class="leading-relaxed">The simple act of gardening connects us with nature in a fundamental way. But beyond the joy of seeing a seed sprout into a beautiful plant, horticultural therapy harnesses this connection for therapeutic purposes. It's an evidence-based practice that uses plants and gardening activities to improve physical and mental health.</p>
<h3 class="font-headline text-2xl mt-6 mb-4 font-semibold">Cognitive and Physical Benefits</h3>
<p class="leading-relaxed">Gardening is a surprisingly complex activity. It involves planning, problem-solving, and memory, which can help improve cognitive functions. Physically, tasks like digging, planting, and watering enhance motor skills, endurance, and balance.</p>
<ul class="list-disc list-inside my-4 space-y-2">
  <li><strong>Planning a garden layout:</strong> Engages executive functions.</li>
  <li><strong>Remembering watering schedules:</strong> Exercises memory.</li>
  <li><strong>Handling tools:</strong> Improves grip strength and coordination.</li>
</ul>
<h3 class="font-headline text-2xl mt-6 mb-4 font-semibold">Emotional and Social Well-being</h3>
<p class="leading-relaxed">There's a reason we feel better after spending time in a garden. Nature has a restorative effect on our minds. Tending to plants can reduce symptoms of anxiety and depression, lower stress levels, and increase feelings of calm and contentment. Group gardening projects also foster social interaction and a sense of community, combating loneliness and isolation.</p>
<p class="leading-relaxed">For many, watching something they've nurtured grow and flourish provides a powerful sense of accomplishment and purpose. It's a living metaphor for growth and resilience.</p>
    `,
    image: findImage('blog-4'),
    sources: ['Horticultural Therapy Institute. (n.d.). What is Horticultural Therapy?'],
  },
  {
    slug: 'the-role-of-play-in-pediatric-ot',
    title: 'More Than a Game: The Role of Play in Pediatric OT',
    author: 'Dr. Aisha Khan',
    date: '2024-05-19',
    excerpt: "For children, play is their primary occupation. Learn how occupational therapists use structured and unstructured play to help children develop essential life skills.",
    content: `
<p class="leading-relaxed">When a child is referred to an occupational therapist, parents are often surprised to see a therapy room that looks more like a playroom. This is by design. In pediatric OT, play is not just a reward; it is the primary therapeutic tool. It is through play that children learn about the world, practice new skills, and make sense of their experiences.</p>
<h3 class="font-headline text-2xl mt-6 mb-4 font-semibold">Developing Skills Through Play</h3>
<p class="leading-relaxed">A "just-right challenge" in a play-based activity can target a wide range of developmental skills. Whether it's building with blocks, completing a puzzle, or navigating an obstacle course, each activity is carefully chosen to meet the child's specific goals.</p>
<ul class="list-disc list-inside my-4 space-y-2">
  <li><strong>Fine Motor Skills:</strong> Stringing beads, using scissors, playing with LEGOs.</li>
  <li><strong>Gross Motor Skills:</strong> Climbing, jumping, swinging.</li>
  <li><strong>Social Skills:</strong> Taking turns in a game, sharing toys, cooperative play.</li>
  <li><strong>Sensory Integration:</strong> Playing with sand, water, or play-doh.</li>
</ul>
<h3 class="font-headline text-2xl mt-6 mb-4 font-semibold">The Power of Motivation</h3>
<p class="leading-relaxed">The magic of using play in therapy is that it's intrinsically motivating. Children are more likely to engage in challenging tasks and persist through frustration when the activity is fun. This builds not only their skills but also their self-esteem and resilience. An OT's job is to be a "play master," skillfully guiding the session to ensure it is both therapeutic and enjoyable.</p>
    `,
    image: findImage('blog-3'),
    sources: ['Bundy, A. C. (2002). Play theory and research. In Play as a medium for therapy.'],
  },
];

export async function getPosts(query?: string): Promise<BlogPost[]> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));

  if (query) {
    return posts.filter(post =>
      post.title.toLowerCase().includes(query.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(query.toLowerCase())
    );
  }
  return posts;
}

export async function getPost(slug: string): Promise<BlogPost | undefined> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 300));
  return posts.find(post => post.slug === slug);
}
