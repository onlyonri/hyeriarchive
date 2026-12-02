

// ================================
// HYERI ARCHIVE
// ================================

// 首頁時鐘
function updateClock() {
  const clock = document.getElementById("clock");
  if (!clock) return;

  clock.textContent = new Date().toLocaleTimeString("zh-TW", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Taipei"
  });
}

updateClock();
setInterval(updateClock, 1000);


// ================================
// 李惠利作品資料庫
// ================================

const categories = {
  drama: {
    title: "DRAMA",
    description: "李惠利的戲劇作品收藏",
    works: [
      {
        year: "2012",
        title: "美味人生",
        original: "맛있는 인생",
        role: "張美賢"
      },
      {
        year: "2014",
        title: "善巖女高偵探團",
        original: "선암여고 탐정단",
        role: "李藝熙"
      },
      {
        year: "2015",
        title: "海德、哲基爾與我",
        original: "하이드 지킬, 나",
        role: "閔宇貞"
      },
      {
        year: "2015",
        title: "請回答1988",
        original: "응답하라 1988",
        role: "成德善"
      },
      {
        year: "2016",
        title: "戲子",
        original: "딴따라",
        role: "鄭可琳"
      },
      {
        year: "2017",
        title: "Two Cops",
        original: "투깝스",
        role: "宋智安"
      },
      {
        year: "2019",
        title: "清日電子李小姐",
        original: "청일전자 미쓰리",
        role: "李善心"
      },
      {
        year: "2020",
        title: "青春紀錄",
        original: "청춘기록",
        role: "李海智（客串）"
      },
      {
        year: "2021",
        title: "我的室友是九尾狐",
        original: "간 떨어지는 동거",
        role: "李潭"
      },
      {
        year: "2021",
        title: "花開時想月",
        original: "꽃 피면 달 생각하고",
        role: "姜露瑞"
      },
      {
        year: "2022",
        title: "以一當百執事",
        original: "일당백집사",
        role: "白東珠"
      },
      {
        year: "2025",
        title: "善意的競爭",
        original: "선의의 경쟁",
        role: "柳在怡"
      }
    ]
  },

  movie: {
    title: "MOVIE",
    description: "李惠利的電影作品收藏",
    works: []
  },

  variety: {
    title: "VARIETY SHOW",
    description: "綜藝節目收藏",
    works: []
  },

  award: {
    title: "AWARDS",
    description: "獎項與入圍紀錄",
    works: []
  },

  magazine: {
    title: "MAGAZINE & CF",
    description: "雜誌與品牌代言",
    works: []
  },

  timeline: {
    title: "TIMELINE",
    description: "李惠利演藝活動時間軸",
    works: []
  }
};


// ================================
// 分類頁面顯示
// ================================

const params = new URLSearchParams(window.location.search);
const type = params.get("type");
const category = categories[type];

if (category) {
  const title = document.getElementById("category-title");
  const description = document.getElementById("category-description");
  const list = document.getElementById("work-list");

  if (title && description && list) {
    title.textContent = category.title;
    description.textContent = category.description;

    list.innerHTML = "";

    if (category.works.length === 0) {
      list.textContent = "作品收藏即將新增，敬請期待！";
    }

    category.works.forEach(work => {
      const card = document.createElement("article");
      card.className = "work-card";

      const year = document.createElement("span");
      year.className = "work-year";

      const name = document.createElement("h3");
      name.className = "work-title";

      const original = document.createElement("p");
      original.className = "work-original";

      const role = document.createElement("p");
      role.className = "work-role";

      if (typeof work === "string") {
        name.textContent = work;
      } else {
        year.textContent = work.year;
        name.textContent = work.title;
        original.textContent = work.original;
        role.textContent = "飾演角色｜" + work.role;
      }

      card.append(year, name, original, role);
      list.appendChild(card);
    });

    document.title = category.title + " | HYERI ARCHIVE";
  }
} else if (document.getElementById("category-title")) {
  document.getElementById("category-title").textContent = "NOT FOUND";
  document.getElementById("category-description").textContent =
    "找不到這個分類。";
}

