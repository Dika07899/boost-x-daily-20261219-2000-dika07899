// Boost make.fun on X - round boost-x-daily-20261219-2000
// Entry by @dika07899. POSTS.json lists the four quote posts.
const posts: string[] = [
  "https://x.com/Dika07899/status/2134638124131287501",
  "https://x.com/Dika07899/status/2134638634611687823",
  "https://x.com/Dika07899/status/2134639558797181267",
  "https://x.com/Dika07899/status/2134657686470119545",
];
for (const post of posts) {
  if (!/^https:\/\/x\.com\/Dika07899\/status\/\d+$/.test(post)) {
    throw new Error(`Invalid post URL: ${post}`);
  }
  console.log(post);
}
console.log(`OK: ${posts.length} posts for boost-x-daily-20261219-2000`);
