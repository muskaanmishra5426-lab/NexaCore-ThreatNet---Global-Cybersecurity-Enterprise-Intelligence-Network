let posts = [
  {
    id: 1,
    author: "Dr. Aravind Nair",
    role: "Chief CISO, Global Diplomatic Grid",
    tag: "Cyber Advisory",
    time: "18 mins ago",
    content: "Zero-day vulnerability patched across sovereign cloud nodes. All enterprise partners are advised to rotate encryption keys immediately.",
    likes: 42,
    liked: false,
    comments: ["Verified on our Geneva node. Thank you!", "NexaCore auto-patch deployed cleanly."]
  },
  {
    id: 2,
    author: "Muskaan Mishra",
    role: "Founder & Chief Architect @ NexaCoreOS",
    tag: "AI Research",
    time: "1 hour ago",
    content: "Excited to announce NexaCore Sovereign AI v2.4 — capable of auditing 10,000+ cross-border compliance documents in under 4 seconds with zero external data leakage.",
    likes: 128,
    liked: true,
    comments: ["Huge milestone for enterprise AI!", "Looking forward to deploying this in our division."]
  },
  {
    id: 3,
    author: "Elena Rostova",
    role: "Director of Digital Security",
    tag: "Diplomatic Tech",
    time: "3 hours ago",
    content: "Quantum-resistant encryption is no longer optional for embassies and financial institutions. Transitioning our communication channels to Zero-Trust architecture.",
    likes: 67,
    liked: false,
    comments: []
  }
];

let analysts = [
  { id: 1, name: "Dr. Aravind Nair", org: "Global Diplomatic Grid", following: true },
  { id: 2, name: "Elena Rostova", org: "EU Cyber Defense", following: true },
  { id: 3, name: "Vikramaditya Rao", org: "FinTech Security Labs", following: false },
  { id: 4, name: "Sarah Jenkins", org: "CloudSec Alliance", following: false }
];

function renderPosts() {
  const container = document.getElementById("feedContainer");
  const query = document.getElementById("searchFeed").value.toLowerCase();
  container.innerHTML = "";

  const filtered = posts.filter(p =>
    p.content.toLowerCase().includes(query) ||
    p.author.toLowerCase().includes(query) ||
    p.tag.toLowerCase().includes(query)
  );

  filtered.forEach(post => {
    const commentsHTML = post.comments.map(c => `<div class="comment-item">💬 ${c}</div>`).join("");
    container.innerHTML += `
      <div class="post-card">
        <div class="post-header">
          <div>
            <div class="post-author">${post.author}</div>
            <div class="post-meta">${post.role} • ${post.time}</div>
          </div>
          <span class="tag-badge">${post.tag}</span>
        </div>
        <div class="post-content">${post.content}</div>
        <div class="post-footer">
          <button class="action-btn ${post.liked ? 'liked' : ''}" onclick="toggleLike(${post.id})">
            👍 Endorse (${post.likes})
          </button>
          <span class="action-btn">💬 Remarks (${post.comments.length})</span>
        </div>
        <div class="comments-box">
          ${commentsHTML}
          <div class="comment-form">
            <input type="text" id="commentInput-${post.id}" placeholder="Add an intelligence remark..." />
            <button onclick="addComment(${post.id})">Reply</button>
          </div>
        </div>
      </div>
    `;
  });

  document.getElementById("postCount").innerText = posts.length;
}

function createPost() {
  const input = document.getElementById("postInput");
  const tag = document.getElementById("postTag").value;
  const text = input.value.trim();

  if (!text) return;

  posts.unshift({
    id: Date.now(),
    author: "Muskaan Mishra",
    role: "Founder & Chief Architect @ NexaCoreOS",
    tag: tag,
    time: "Just now",
    content: text,
    likes: 1,
    liked: true,
    comments: []
  });

  input.value = "";
  renderPosts();
}

function toggleLike(id) {
  const post = posts.find(p => p.id === id);
  if (!post) return;
  post.liked = !post.liked;
  post.likes += post.liked ? 1 : -1;
  renderPosts();
}

function addComment(id) {
  const input = document.getElementById(`commentInput-${id}`);
  const text = input.value.trim();
  if (!text) return;
  const post = posts.find(p => p.id === id);
  post.comments.push(`Muskaan Mishra: ${text}`);
  renderPosts();
}

function renderAnalysts() {
  const list = document.getElementById("analystList");
  list.innerHTML = "";
  let followingCount = 0;

  analysts.forEach(a => {
    if (a.following) followingCount++;
    list.innerHTML += `
      <div class="analyst-item">
        <div class="analyst-info">
          <strong>${a.name}</strong>
          <span>${a.org}</span>
        </div>
        <button class="follow-btn ${a.following ? 'following' : ''}" onclick="toggleFollow(${a.id})">
          ${a.following ? 'Connected' : '+ Connect'}
        </button>
      </div>
    `;
  });

  document.getElementById("followingCount").innerText = followingCount;
}

function toggleFollow(id) {
  const analyst = analysts.find(a => a.id === id);
  analyst.following = !analyst.following;
  renderAnalysts();
}

renderPosts();
renderAnalysts();