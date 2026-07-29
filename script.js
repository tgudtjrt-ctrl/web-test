const places = [
  {
    name: "전북대학교",
    category: "대학 · 교육",
    description: "4년간 배움과 우정이 쌓인 나의 alma mater, 전주에서의 대학 생활의 중심.",
    emoji: "🎓",
    lat: 35.8466752,
    lng: 127.1337209,
  },
  {
    name: "한옥마을",
    category: "관광 · 문화",
    description: "전통 한옥 골목을 거닐며 전주의 멋과 분위기를 느끼는 나의 문화 산책 코스.",
    emoji: "🏯",
    lat: 35.8155055,
    lng: 127.1545512,
  },
  {
    name: "아중저수지",
    category: "자연 · 휴식",
    description: "호수를 따라 걷는 산책로와 노을이 아름다운, 마음을 비우는 힐링 공간.",
    emoji: "🌅",
    lat: 35.821844,
    lng: 127.1771461,
  },
  {
    name: "전주중앙여자고등학교",
    category: "고등학교 · 교육",
    description: "수많은 추억과 성장의 순간이 담긴, 소중했던 학창 시절의 무대.",
    emoji: "📚",
    lat: 35.8281628,
    lng: 127.1684376,
  },
  {
    name: "신쓰부",
    category: "맛집 · 중식",
    description: "해물쟁반짜장과 스페셜 코스로 친구들과 자주 찾던 전주 최애 중식당.",
    emoji: "🍜",
    lat: 35.830781,
    lng: 127.1718072,
  },
  {
    name: "진안짜글이",
    category: "맛집 · 한식",
    description: "진안 흑돼지 짜글이 한 그릇으로 든든하게 마무리하는 나의 comfort food.",
    emoji: "🥘",
    lat: 35.8312407,
    lng: 127.1643109,
  },
];

const map = L.map("map", {
  scrollWheelZoom: true,
}).setView([35.8305, 127.158], 13);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  maxZoom: 19,
}).addTo(map);

const markers = [];
const listEl = document.getElementById("place-list");

function buildPopupContent(place) {
  return `
    <div class="popup-card">
      <div class="popup-emoji">${place.emoji}</div>
      <div class="popup-name">${place.name}</div>
      <span class="popup-category">${place.category}</span>
      <p class="popup-desc">${place.description}</p>
    </div>
  `;
}

places.forEach((place, index) => {
  const icon = L.divIcon({
    className: "emoji-marker",
    html: `<span>${place.emoji}</span>`,
    iconSize: [42, 42],
    iconAnchor: [21, 21],
    popupAnchor: [0, -24],
  });

  const marker = L.marker([place.lat, place.lng], { icon })
    .addTo(map)
    .bindPopup(buildPopupContent(place), {
      closeButton: true,
      maxWidth: 280,
    });

  markers.push(marker);

  const item = document.createElement("button");
  item.type = "button";
  item.className = "place-item";
  item.dataset.index = index;
  item.innerHTML = `
    <span class="place-emoji">${place.emoji}</span>
    <span class="place-info">
      <strong>${place.name}</strong>
      <span>${place.category}</span>
    </span>
  `;

  item.addEventListener("click", () => {
    map.setView([place.lat, place.lng], 15, { animate: true });
    marker.openPopup();
    setActiveItem(index);
  });

  listEl.appendChild(item);
});

function setActiveItem(activeIndex) {
  document.querySelectorAll(".place-item").forEach((el, i) => {
    el.classList.toggle("active", i === activeIndex);
  });
}

map.on("popupopen", (e) => {
  const index = markers.findIndex((m) => m.getPopup() === e.popup);
  if (index !== -1) setActiveItem(index);
});

map.on("popupclose", () => {
  document.querySelectorAll(".place-item").forEach((el) => {
    el.classList.remove("active");
  });
});

const bounds = L.latLngBounds(places.map((p) => [p.lat, p.lng]));
map.fitBounds(bounds, { padding: [48, 48] });
