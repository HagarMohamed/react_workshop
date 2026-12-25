

const photo = (seed, w = 800, h = 600) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;
const avatar = (n) => `https://i.pravatar.cc/150?img=${n}`;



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
