/**
 * API Abstraction Layer & Backend Service Client Simulation
 * Built for seamless transition to REST/GraphQL APIs with WebSockets.
 */
class ApiService {
  static async getFeedProfiles() {
    // Simulates GET /api/v1/feed
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: "usr_101",
            name: "Maya Lin",
            age: 20,
            major: "Computer Science",
            classYear: "'26",
            bio: "Looking for someone to study at Bobst library with and grab late night boba afterwards. CS major by day, indie concert enthusiast by night!",
            distance: "0.4 miles away",
            isEduVerified: true,
            images: [
              "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=80",
              "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=80",
              "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1000&q=80"
            ],
            tags: ["💻 Coding", "🎸 Indie Rock", "🧋 Boba Tea", "📚 Study Partner"],
            prompts: {
              spot: "5th floor quiet corner at Bobst library with a view of Washington Square Park 🌿",
              sunday: "Sleeping in till 11, getting an iced matcha, then wandering around Greenwich Village vintage shops 🎧"
            }
          },
          {
            id: "usr_102",
            name: "Marcus Vance",
            age: 21,
            major: "Pre-Med / Biology",
            classYear: "'25",
            bio: "Future doctor currently surviving Organic Chemistry. Big on intramural soccer, coffee shops, and campus dogs.",
            distance: "1.2 miles away",
            isEduVerified: true,
            images: [
              "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&q=80",
              "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=1000&q=80",
              "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1000&q=80"
            ],
            tags: ["⚽ Soccer", "☕ Espresso", "🔬 Biology", "🐕 Dogs"],
            prompts: {
              spot: "The sunlit lawn outside the student center between labs ☀️",
              sunday: "Early morning 5k run, brewing double-shot espresso, and catching Sunday afternoon soccer matches ⚽"
            }
          },
          {
            id: "usr_103",
            name: "Sophia Chen",
            age: 19,
            major: "Graphic Design",
            classYear: "'27",
            bio: "Art studio dweller. Always down for campus food truck runs or gallery walks in the city.",
            distance: "0.8 miles away",
            isEduVerified: true,
            images: [
              "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1000&q=80",
              "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=1000&q=80",
              "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=1000&q=80"
            ],
            tags: ["🎨 Fine Arts", "📸 Photography", "🌮 Food Trucks", "🎧 Vinyl"],
            prompts: {
              spot: "The design studio basement where the good lighting and printmakers are 🎨",
              sunday: "Thrifting vinyl in SoHo followed by grabbing street tacos and sketching people in the park 🌮"
            }
          }
        ]);
      }, 150);
    });
  }

  static async recordSwipe(targetUserId, action) {
    // Simulates POST /api/v1/swipes
    return new Promise((resolve) => {
      setTimeout(() => {
        const isMatch = action === "like" || action === "superlike";
        resolve({ success: true, isMatch });
      }, 100);
    });
  }

  static async getMatches() {
    // Simulates GET /api/v1/matches
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: "usr_201",
            name: "Chloe",
            avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
            lastMessage: "See you at the student lounge!",
            time: "10m ago"
          },
          {
            id: "usr_202",
            name: "Jordan",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
            lastMessage: "Are you taking Intro to Psych?",
            time: "1h ago"
          }
        ]);
      }, 100);
    });
  }
}

// App State Management
let profiles = [];
let currentIndex = 0;
let currentChatUser = null;

// DOM Elements
const cardImg = document.getElementById('card-img');
const cardName = document.getElementById('card-name');
const cardAge = document.getElementById('card-age');
const cardMeta = document.getElementById('card-meta');
const cardBio = document.getElementById('card-bio');
const cardDist = document.getElementById('card-dist');
const cardTags = document.getElementById('card-tags');
const cardStack = document.getElementById('card-stack');

async function initApp() {
  profiles = await ApiService.getFeedProfiles();
  renderCard();
  loadMatches();
}

function renderCard() {
  if (currentIndex >= profiles.length) {
    cardStack.innerHTML = `
      <div class="flex flex-col items-center justify-center h-full text-center p-6 space-y-3 text-slate-400">
        <i class="fa-solid fa-sparkles text-4xl text-rose-500 mb-2"></i>
        <h3 class="text-xl font-bold text-white">You've seen everyone!</h3>
        <p class="text-xs">Check back later for more students joining CampusConnect.</p>
        <button onclick="resetCards()" class="mt-4 px-5 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white rounded-full transition-colors">Restart Cards</button>
      </div>
    `;
    return;
  }

  const p = profiles[currentIndex];
  cardImg.src = p.images[0];
  cardName.textContent = p.name;
  cardAge.textContent = p.age;
  cardMeta.innerHTML = `<i class="fa-solid fa-book-open text-xs"></i> ${p.major} &bull; Class of ${p.classYear}`;
  cardBio.textContent = p.bio;
  cardDist.textContent = p.distance;

  cardTags.innerHTML = p.tags.map(tag => `<span class="tag-pill">${tag}</span>`).join('');
}

async function handleSwipe(action) {
  if (currentIndex >= profiles.length) return;

  const currentProfile = profiles[currentIndex];
  const animationClass = action === 'pass' ? 'swipe-left' : 'swipe-right';
  cardStack.classList.add(animationClass);

  const response = await ApiService.recordSwipe(currentProfile.id, action);

  setTimeout(() => {
    cardStack.classList.remove(animationClass);
    if (response.isMatch) {
      showMatchModal(currentProfile);
    } else {
      currentIndex++;
      renderCard();
    }
  }, 350);
}

function openDetailsModal() {
  if (currentIndex >= profiles.length) return;
  const p = profiles[currentIndex];

  document.getElementById('detail-name').textContent = p.name;
  document.getElementById('detail-age').textContent = p.age;
  document.getElementById('detail-major-text').textContent = `${p.major} • Class of ${p.classYear}`;
  document.getElementById('detail-dist-text').textContent = p.distance;
  document.getElementById('detail-bio').textContent = p.bio;

  document.getElementById('detail-main-photo').src = p.images[0];
  document.getElementById('detail-prompt-spot').textContent = p.prompts.spot;
  document.getElementById('detail-prompt-sunday').textContent = p.prompts.sunday;

  const remainingPhotos = p.images.slice(1);
  const galleryContainer = document.getElementById('detail-photo-gallery');
  galleryContainer.innerHTML = remainingPhotos.map(imgUrl => `
    <div class="rounded-2xl overflow-hidden border border-slate-800/80 shadow-md h-[420px] bg-slate-900 flex items-center justify-center">
      <img src="${imgUrl}" class="w-full h-full object-cover object-[center_20%]">
    </div>
  `).join('');

  document.getElementById('detail-tags').innerHTML = p.tags.map(tag => `
    <span class="bg-slate-900 text-slate-200 border border-slate-700/70 text-xs font-medium px-3 py-1.5 rounded-full">${tag}</span>
  `).join('');

  const modal = document.getElementById('details-modal');
  modal.scrollTop = 0;
  modal.classList.remove('translate-y-full');
}

function closeDetailsModal() {
  const modal = document.getElementById('details-modal');
  modal.classList.add('translate-y-full');
}

function handleSwipeFromDetails(action) {
  closeDetailsModal();
  setTimeout(() => {
    handleSwipe(action);
  }, 250);
}

function showMatchModal(profile) {
  document.getElementById('match-modal-text').textContent = `You and ${profile.name} liked each other!`;
  document.getElementById('match-modal').classList.remove('hidden');
  document.getElementById('match-modal').classList.add('flex');
}

function closeMatchModal() {
  document.getElementById('match-modal').classList.add('hidden');
  document.getElementById('match-modal').classList.remove('flex');
  currentIndex++;
  renderCard();
}

function openChatFromModal() {
  const p = profiles[currentIndex];
  closeMatchModal();
  openChat(p.name, p.images[0]);
}

function resetCards() {
  currentIndex = 0;
  initApp();
}

async function loadMatches() {
  const matches = await ApiService.getMatches();
  const newMatchesContainer = document.getElementById('new-matches-list');
  const conversationsContainer = document.getElementById('conversations-list');

  newMatchesContainer.innerHTML = matches.map(m => `
    <div onclick="openChat('${m.name}', '${m.avatar}')" class="flex-shrink-0 flex flex-col items-center gap-1 cursor-pointer">
      <div class="w-16 h-16 rounded-full p-0.5 bg-gradient-to-tr from-rose-500 to-indigo-500">
        <img src="${m.avatar}" class="w-full h-full rounded-full object-cover object-[center_20%]">
      </div>
      <span class="text-xs text-slate-300 font-medium">${m.name}</span>
    </div>
  `).join('');

  conversationsContainer.innerHTML = matches.map(m => `
    <div onclick="openChat('${m.name}', '${m.avatar}')" class="flex items-center gap-3 p-3 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-slate-700 cursor-pointer transition-all">
      <img src="${m.avatar}" class="w-12 h-12 rounded-full object-cover object-[center_20%]">
      <div class="flex-1 min-w-0">
        <div class="flex justify-between items-baseline">
          <h4 class="font-semibold text-slate-100 text-sm truncate">${m.name}</h4>
          <span class="text-[10px] text-slate-400">${m.time}</span>
        </div>
        <p class="text-xs text-slate-400 truncate font-medium">${m.lastMessage}</p>
      </div>
    </div>
  `).join('');
}

function switchTab(tabId) {
  document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));

  const selectedTab = document.getElementById(`tab-${tabId}`);
  selectedTab.classList.remove('hidden');
  selectedTab.classList.add('active');

  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
  document.getElementById(`nav-${tabId}`).classList.add('active');
}

function openChat(name, avatar) {
  currentChatUser = { name, avatar };
  document.getElementById('chat-name').textContent = name;
  document.getElementById('chat-match-name').textContent = name;
  document.getElementById('chat-avatar').src = avatar;
  document.getElementById('chat-overlay').classList.remove('translate-x-full');
}

function closeChat() {
  document.getElementById('chat-overlay').classList.add('translate-x-full');
}

function sendMessage() {
  const input = document.getElementById('chat-input');
  const text = input.value.trim();
  if (!text) return;

  const msgs = document.getElementById('chat-messages');

  const userMsg = document.createElement('div');
  userMsg.className = 'flex justify-end';
  userMsg.innerHTML = `<div class="bg-rose-500 text-white rounded-2xl rounded-tr-none px-3.5 py-2 max-w-[80%]">${text}</div>`;
  msgs.appendChild(userMsg);
  input.value = '';
  msgs.scrollTop = msgs.scrollHeight;

  setTimeout(() => {
    const replyMsg = document.createElement('div');
    replyMsg.className = 'flex justify-start';
    replyMsg.innerHTML = `<div class="bg-slate-800 text-slate-200 rounded-2xl rounded-tl-none px-3.5 py-2 max-w-[80%]">Hey! Thanks for connecting 😊</div>`;
    msgs.appendChild(replyMsg);
    msgs.scrollTop = msgs.scrollHeight;
  }, 1000);
}

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  initApp();
});