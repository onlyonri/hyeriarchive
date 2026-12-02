

function updateClock() {
  const clock = document.getElementById("clock");
  if (!clock) return;

  const now = new Date();

  clock.textContent = now.toLocaleTimeString("zh-TW", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Taipei"
  });
}

updateClock();
setInterval(updateClock, 1000);

// 分類頁面資料
const categories = {
  drama: {
    title: "DRAMA",
    description: "李惠利出演的戲劇作品",
    works: ["請在此新增戲劇作品"]
  },
  movie: {
    title: "MOVIE",
    description: "李惠利出演的電影作品",
    works: ["請在此新增電影作品"]
  },
  variety: {
    title: "VARIETY SHOW",
    description: "綜藝節目與特別出演紀錄",
    works: ["請在此新增綜藝節目"]
  },
  award: {
    title: "AWARDS",
    description: "獎項與入圍紀錄",
    works: ["請在此新增獎項"]
  },
  magazine: {
    title: "MAGAZINE & CF",
    description: "雜誌拍攝與品牌代言",
    works: ["請在此新增雜誌及代言"]
  },
  timeline: {
    title: "TIMELINE",
    description: "李惠利的演藝活動時間軸",
    works: ["請在此新增年度紀錄"]
  }
};

const params = new URLSearchParams(window.location.search);
const type = params.get("type");
const category = categories[type];

if (category) {
  document.getElementById("category-title").textContent =
    category.title;

  document.getElementById("category-description").textContent =
    category.description;

  const list = document.getElementById("work-list");

  category.works.forEach(work => {
    const item = document.createElement("div");
    item.className = "work-item";
    item.textContent = "📄 " + work;
    list.appendChild(item);
  });

  document.title = category.title + " | HYERI ARCHIVE";
} else if (document.getElementById("category-title")) {
  document.getElementById("category-title").textContent = "NOT FOUND";
  document.getElementById("category-description").textContent =
    "找不到這個分類。";
}

