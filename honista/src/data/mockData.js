// Fake data so the screens have something to show.
// Replace these with real API calls later.

const photo = (seed, w = 800, h = 600) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;
const avatar = (n) => `https://i.pravatar.cc/150?img=${n}`;

export const currentUser = {
  name: "Sam Spencer",
  username: "sam.spencer",
  avatar: avatar(12),
  bio: "Dream big. Travel far. ❤️",
  location: "New York, USA",
  website: "https://samspencer.dev",
  joined: "March 2022",
  stats: { posts: 128, followers: "12.5K", following: 856, likes: "45.8K" },
};

export const stories = [
  { id: 1, name: "Your Story", avatar: avatar(12) },
  { id: 2, name: "Alex", avatar: avatar(33) },
  { id: 3, name: "Sophie", avatar: avatar(47) },
  { id: 4, name: "David", avatar: avatar(15) },
];

export const posts = [
  {
    id: "1",
    user: { name: "Olivia Johnson", username: "oliviaj", avatar: avatar(5) },
    location: "New York, USA",
    timeAgo: "2h ago",
    image: photo("sunset-mountains"),
    caption: "Chasing sunsets in the mountains",
    hashtags: ["#wanderlust", "#nature", "#travel"],
    likes: "7.5K",
    comments: 316,
    shares: 125,
    saves: 248,
    views: "18.5K",
  },
  {
    id: "2",
    user: { name: "Chloe Wang", username: "chloew", avatar: avatar(45) },
    location: "Amalfi, Italy",
    timeAgo: "5h ago",
    image: photo("amalfi-coast"),
    caption: "Coffee with a view",
    hashtags: ["#coast", "#summer"],
    likes: "3.2K",
    comments: 98,
    shares: 40,
    saves: 120,
    views: "9.1K",
  },
];

export const comments = [
  {
    id: 1,
    user: { name: "Hannah Wilson", avatar: avatar(32) },
    text: "Absolutely stunning view! 😍",
    timeAgo: "1h",
    likes: 24,
  },
  {
    id: 2,
    user: { name: "Mark Evans", avatar: avatar(52) },
    text: "Adding this place to my bucket list.",
    timeAgo: "45m",
    likes: 11,
  },
  {
    id: 3,
    user: { name: "Elisa Rossi", avatar: avatar(23) },
    text: "The colors are unreal. Great shot!",
    timeAgo: "20m",
    likes: 5,
  },
];

export const suggestedUsers = [
  { id: 1, name: "Amelia Stone", username: "ameliastone", avatar: avatar(9) },
  { id: 2, name: "James Martin", username: "jamesm", avatar: avatar(60) },
  { id: 3, name: "Chloe Wang", username: "chloew", avatar: avatar(45) },
];

export const profilePhotos = [
  photo("profile-1", 400, 400),
  photo("profile-2", 400, 400),
  photo("profile-3", 400, 400),
  photo("profile-4", 400, 400),
  photo("profile-5", 400, 400),
  photo("profile-6", 400, 400),
  photo("profile-7", 400, 400),
  photo("profile-8", 400, 400),
];

export const storyHighlights = [
  photo("hl-1", 200, 200),
  photo("hl-2", 200, 200),
  photo("hl-3", 200, 200),
  photo("hl-4", 200, 200),
];

export const followers = [avatar(1), avatar(2), avatar(3), avatar(4), avatar(6)];
export const following = [avatar(7), avatar(8), avatar(10), avatar(11), avatar(13)];
