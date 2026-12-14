
// ======================================
// SPACE ARCHIVE
// SCENE 01 ~ SCENE 04
// ======================================


// ======================================
// 공통 스크롤 계산
// ======================================

// 숫자를 0~1 사이로 제한
function clamp(value) {
  return Math.max(0, Math.min(1, value));
}


// 씬의 스크롤 진행도 계산
function getSceneProgress(scene) {

  if (!scene) return 0;

  const distance =
    scene.offsetHeight - window.innerHeight;

  if (distance <= 0) return 0;

  const progress =
    -scene.getBoundingClientRect().top / distance;

  return clamp(progress);
}


// 부드러운 전환 계산
function smooth(start, end, value) {

  const t = clamp(
    (value - start) / (end - start)
  );

  return t * t * (3 - 2 * t);
}



// ======================================
// SCENE 01 + SCENE 02
// 이미지 스크롤 등장
// ======================================

function revealImages(sceneSelector, steps) {

  const scene = document.querySelector(sceneSelector);

  if (!scene) return;

  const progress = getSceneProgress(scene);

  steps.forEach((step) => {

    const image = scene.querySelector(step.selector);

    if (!image) return;

    image.classList.toggle(
      "visible",
      progress >= step.at
    );

  });

}


function updateScene01And02() {

  // SCENE 01
  revealImages(".scene01", [

    { selector: ".shelf", at: 0.05 },
    { selector: ".material01", at: 0.11 },
    { selector: ".material02", at: 0.17 },
    { selector: ".chair", at: 0.23 },
    { selector: ".lamp", at: 0.29 },
    { selector: ".plant", at: 0.35 }

  ]);


  // SCENE 02
  revealImages(".scene02", [

    { selector: ".photo01", at: 0.12 },
    { selector: ".photo02", at: 0.30 }

  ]);

}



// ======================================
// SCENE 03
// 인테리어 스타일 갤러리
// ======================================

(() => {

  const scene = document.getElementById("scene03");

  if (!scene) return;

  const base = "./images/scene03/";


  // 스타일별 사진 + 정보
  const styles = [

    // 01. MODERN FRENCH CLASSIC
    {
      name: "Modern French Classic",

      main: "modernfrenchclassic.jpg",
      bg: "modernfrenchclassicbg.jpg",
      examples: "modernfrenchclassicex.png",

      keywords: [
        "우아함", "대칭성", "장식성",
        "고급스러움", "정돈감", "클래식"
      ],

      colors: [
        "#F0EDE5",
        "#D4CBBB",
        "#A9A59C",
        "#302E2C",
        "#B5A07D"
      ],

      features: [
        {
          title: "섬세한 몰딩과 장식적 구조",
          text: "벽과 천장의 몰딩과 아치형 출입구가 클래식하고 우아한 분위기를 형성한다."
        },
        {
          title: "앤티크 가구와 조명",
          text: "곡선형 침대 프레임과 크리스털 샹들리에가 고풍스러운 아름다움을 더한다."
        },
        {
          title: "절제된 색채와 명암 대비",
          text: "화이트와 아이보리에 블랙 가구를 배치해 화려한 장식을 차분하게 정리한다."
        }
      ]
    },


    // 02. EUROPEAN VINTAGE
    {
      name: "European Vintage",

      main: "europeanvintage.jpg",
      bg: "europeanvintagebg.jpg",
      examples: "europeanvintageex.png",

      keywords: [
        "앤티크", "자연스러움", "클래식",
        "따뜻함", "아늑함", "빈티지"
      ],

      colors: [
        "#E5DDCC",
        "#594536",
        "#929778",
        "#AC6C59",
        "#3F4B56"
      ],

      features: [
        {
          title: "오래된 원목 가구",
          text: "짙은 원목 옷장과 책상, 곡선형 의자가 시간의 흔적이 느껴지는 분위기를 만든다."
        },
        {
          title: "전통적인 패턴과 패브릭",
          text: "페르시안 스타일 러그와 패턴 침구가 공간에 풍부한 질감과 따뜻함을 더한다."
        },
        {
          title: "자연 소재와 식물의 조화",
          text: "린넨 느낌의 커튼과 식물이 앤티크 가구에 자연스러운 생기를 더한다."
        }
      ]
    },


    // 03. MINIMAL INTERIOR
    {
      name: "Minimal Interior",

      main: "minimal.png",
      bg: "minimalbg.png",
      examples: "minimalex.png",

      keywords: [
        "단순성", "여백", "균형감",
        "통일성", "정돈", "자연광"
      ],

      colors: [
        "#F0EEE6",
        "#D8D0C0",
        "#AAA69D",
        "#88745C",
        "#444340"
      ],

      features: [
        {
          title: "간결한 형태와 직선적인 구조",
          text: "불필요한 장식 없이 단순한 가구를 사용해 정돈된 공간을 만든다."
        },
        {
          title: "절제된 색채",
          text: "화이트와 베이지 등 뉴트럴 컬러로 차분한 분위기를 형성한다."
        },
        {
          title: "자연 소재와 여백",
          text: "원목과 자연스러운 소재를 활용하고 가구 사이에 여유를 두어 편안함을 더한다."
        }
      ]
    },


    // 04. RETRO ECLECTIC
    {
      name: "Retro Eclectic",

      main: "retro.jpg",
      bg: "retrobg.jpg",
      examples: "retroex.png",

      keywords: [
        "복고풍", "개성", "컬러 대비",
        "믹스매치", "빈티지", "생동감"
      ],

      colors: [
        "#70432D",
        "#D88956",
        "#28578E",
        "#C93D32",
        "#38271F"
      ],

      features: [
        {
          title: "과감한 색상 대비",
          text: "브라운, 코발트블루, 오렌지 등을 함께 사용해 생동감 있는 공간을 만든다."
        },
        {
          title: "미드센추리 가구와 레트로 소품",
          text: "원목 서랍장과 빈티지 오디오, 독특한 조명이 복고적인 분위기를 형성한다."
        },
        {
          title: "다양한 소재와 형태의 조합",
          text: "원목, 유리, 금속과 패브릭을 섞어 개성 있는 공간을 완성한다."
        }
      ]
    }

  ];


  // HTML 요소 연결
  const bg = document.getElementById("scene03-background");

  const main = document.getElementById("scene03-main-image");
  const prev = document.getElementById("scene03-prev-image");
  const next = document.getElementById("scene03-next-image");
  const far = document.getElementById("scene03-far-image");

  const name = document.getElementById("scene03-name");
  const keywords = document.getElementById("scene03-keywords");
  const palette = document.getElementById("scene03-palette");
  const features = document.getElementById("scene03-features");
  const examples = document.getElementById("scene03-examples");

  const number = document.getElementById("scene03-number");
  const error = document.getElementById("scene03-error");


  // 처음에는 Minimal Interior
  let currentIndex = 2;

  let renderToken = 0;


  // 이미지가 없을 때 메시지 표시
  function showError(filename) {
    error.hidden = false;
    error.textContent =
      "이미지를 불러오지 못했습니다: " + filename;

    console.error("이미지 오류:", filename);
  }


  // 이미지 파일 연결
  function setImage(element, filename, token) {

    element.onerror = () => {
      if (token === renderToken) {
        showError(filename);
      }
    };

    element.src = base + filename;
  }


  // 스타일 렌더링
  function renderStyle() {

    const token = ++renderToken;
    error.hidden = true;

    const current = styles[currentIndex];

    const previous = styles[
      (currentIndex - 1 + styles.length) % styles.length
    ];

    const following = styles[
      (currentIndex + 1) % styles.length
    ];

    const farStyle = styles[
      (currentIndex + 2) % styles.length
    ];


    // 대표 사진
    setImage(main, current.main, token);

    // 주변 사진
    setImage(prev, previous.main, token);
    setImage(next, following.main, token);
    setImage(far, farStyle.main, token);

    // 하단 예시 사진
    setImage(examples, current.examples, token);


    // 배경 이미지
    const bgImage = new Image();

    bgImage.onload = () => {

      if (token !== renderToken) return;

      bg.style.backgroundImage =
        `url("${base + current.bg}")`;

    };

    bgImage.onerror = () => {

      if (token !== renderToken) return;

      bg.style.backgroundImage = "none";
      showError(current.bg);

    };

    bgImage.src = base + current.bg;


    // 스타일 이름
    name.textContent = current.name;


    // 스타일 번호
    number.textContent =
      String(currentIndex + 1).padStart(2, "0");


    // 키워드 6개
    keywords.replaceChildren();

    current.keywords.forEach((word) => {

      const span = document.createElement("span");
      span.textContent = word;

      keywords.appendChild(span);

    });


    // 컬러 팔레트
    palette.replaceChildren();

    current.colors.forEach((color) => {

      const circle = document.createElement("span");

      circle.style.backgroundColor = color;
      circle.title = color;

      palette.appendChild(circle);

    });


    // 특징 3개
    features.replaceChildren();

    current.features.forEach((item) => {

      const box = document.createElement("div");
      box.className = "scene03-feature";

      const title = document.createElement("h3");
      title.textContent = item.title;

      const description = document.createElement("p");
      description.textContent = item.text;

      box.appendChild(title);
      box.appendChild(description);

      features.appendChild(box);

    });

  }


  // 왼쪽 화살표
  document
    .getElementById("scene03-prev")
    .addEventListener("click", () => {

      currentIndex =
        (currentIndex - 1 + styles.length) % styles.length;

      renderStyle();

    });


  // 오른쪽 화살표
  document
    .getElementById("scene03-next")
    .addEventListener("click", () => {

      currentIndex =
        (currentIndex + 1) % styles.length;

      renderStyle();

    });


  // 첫 화면 표시
  renderStyle();

})();



// ======================================
// SCENE 04
// 방 3개 페이드 전환
// ======================================

(() => {

  const scene = document.getElementById("scene04");

  if (!scene) return;


  // 방 사진
  const room1 = scene.querySelector(".scene04-room1");
  const room2 = scene.querySelector(".scene04-room2");
  const room3 = scene.querySelector(".scene04-room3");


  // 텍스트
  const title = document.getElementById("scene04-title");

  const description = document.getElementById(
    "scene04-description"
  );

  const number = document.getElementById(
    "scene04-number"
  );


  // 방별 설명
  const roomInfo = [

    {
      title: "WARM & COZY",
      description:
        "원목 가구와 따뜻한 조명,\n부드러운 패브릭으로 만든 아늑한 공간"
    },

    {
      title: "COOL & INDUSTRIAL",
      description:
        "콘크리트와 금속 소재,\n차분한 색상으로 구성된 현대적인 공간"
    },

    {
      title: "PERSONAL & CASUAL",
      description:
        "포스터와 소품, 다양한 가구를 활용해\n개성 있는 분위기를 표현한 공간"
    }

  ];


  // 스크롤 이벤트 실행
  function updateScene04() {

    const progress = getSceneProgress(scene);


    // 1번 방 → 2번 방
    // 30% ~ 45%에서 페이드
    const fade12 = smooth(
      0.30,
      0.45,
      progress
    );


    // 2번 방 → 3번 방
    // 65% ~ 80%에서 페이드
    const fade23 = smooth(
      0.65,
      0.80,
      progress
    );


    // 첫 번째 방은 맨 아래에 계속 표시
    room1.style.opacity = 1;

    // 두 번째 방이 위에 겹쳐 나타남
    room2.style.opacity = fade12;

    // 세 번째 방이 그 위에 겹쳐 나타남
    room3.style.opacity = fade23;


    // 현재 방에 해당하는 설명 표시
    let currentRoom = 0;

    if (progress >= 0.725) {

      currentRoom = 2;

    } else if (progress >= 0.375) {

      currentRoom = 1;

    }


    title.textContent =
      roomInfo[currentRoom].title;

    description.textContent =
      roomInfo[currentRoom].description;

    number.textContent =
      String(currentRoom + 1).padStart(2, "0");

  }


  // SCENE 04 업데이트 함수를
  // 공통 스크롤 처리에서 호출
  window.updateScene04 = updateScene04;


  // 처음 실행
  updateScene04();

})();



// ======================================
// 전체 스크롤 이벤트
// ======================================

let isScrolling = false;

function updateAllScenes() {

  if (isScrolling) return;

  isScrolling = true;

  requestAnimationFrame(() => {

    updateScene01And02();

    if (typeof window.updateScene04 === "function") {
      window.updateScene04();
    }

    isScrolling = false;

  });

}


window.addEventListener(
  "scroll",
  updateAllScenes,
  { passive: true }
);

window.addEventListener(
  "resize",
  updateAllScenes
);


// 처음 화면 업데이트
updateAllScenes();

// ======================================
// SCENE 05
// INTERIOR DETAILS
// ======================================

(() => {

  const scene = document.getElementById("scene05");

  if (!scene) return;

  const roomButtons = scene.querySelectorAll(
    ".scene05-room"
  );

  const details = document.getElementById(
    "scene05-details"
  );

  const folder = "./images/scene05/";


  // ==================================
  // 인테리어별 소품 사진과 설명
  // ==================================

  const interiorData = {


    // ==========================
    // 01. RETRO MAXIMALISM
    // ==========================

    retro: [

      {
        image: "retro1.png",
        title: "따뜻한 조명",
        description:
          "세 공간 모두 노란빛의 조명을 사용해\n아늑한 분위기를 형성함"
      },

      {
        image: "retro2.png",
        title: "개성 있는 소품",
        description:
          "포스터, 책, 오브제 등을 활용해\n거주자의 취향을 표현함"
      },

      {
        image: "retro3.png",
        title: "다양한 소재의 조합",
        description:
          "우드, 금속, 패브릭 등\n서로 다른 소재를 함께 사용함"
      }

    ],


    // ==========================
    // 02. MODERN MINIMALISM
    // ==========================

    modern: [

      {
        image: "modern1.png",
        title: "유리와 금속 가구",
        description:
          "투명한 유리와 금속 프레임을 활용해\n가볍고 현대적인 분위기를 형성함"
      },

      {
        image: "modern2.png",
        title: "종이 펜던트 조명",
        description:
          "둥근 형태의 종이 조명을 사용해\n부드럽고 편안한 분위기를 연출함"
      },

      {
        image: "modern3.png",
        title: "투명한 소재의 활용",
        description:
          "투명한 소재의 가구를 배치해\n좁은 공간에도 개방감을 더함"
      }

    ],


    // ==========================
    // 03. JAPANESE VINTAGE
    // ==========================

    japanese: [

      {
        image: "japanese1.png",
        title: "자연스러운 패브릭",
        description:
          "패턴과 질감이 있는 직물을 활용해\n따뜻하고 편안한 분위기를 형성함"
      },

      {
        image: "japanese2.png",
        title: "따뜻한 간접 조명",
        description:
          "은은한 노란빛의 조명을 활용해\n차분하고 아늑한 공간을 연출함"
      },

      {
        image: "japanese3.png",
        title: "원목 선반",
        description:
          "나무 소재의 선반과 가구를 사용해\n자연스럽고 빈티지한 분위기를 강조함"
      }

    ]

  };


  // ==================================
  // 선택한 스타일 표시
  // ==================================

  function selectInterior(styleName) {

    const selectedDetails = interiorData[styleName];

    if (!selectedDetails) return;


    // 1. 선택한 방 사진만 선명하게
    roomButtons.forEach((button) => {

      const isActive =
        button.dataset.style === styleName;

      button.classList.toggle(
        "is-active",
        isActive
      );

      button.setAttribute(
        "aria-pressed",
        String(isActive)
      );

    });


    // 2. 이전 소품 정보 제거
    details.replaceChildren();


    // 3. 선택한 방의 소품 3개 표시
    selectedDetails.forEach((item, index) => {

      // 소품 한 줄
      const row = document.createElement("div");

      row.className = "scene05-detail-item";

      row.style.animationDelay =
        `${index * 0.07}s`;


      // 원형 이미지
      const image = document.createElement("img");

      image.className = "scene05-detail-image";
      image.src = folder + item.image;
      image.alt = item.title;

      // 사진 오류가 발생하면 콘솔에서 확인
      image.onerror = () => {
        console.error(
          "SCENE 05 이미지 오류:",
          image.src
        );
      };


      // 텍스트 영역
      const textBox = document.createElement("div");

      textBox.className = "scene05-detail-text";


      // 소품 이름
      const title = document.createElement("h3");

      title.textContent = item.title;


      // 소품 설명
      const description = document.createElement("p");

      description.textContent = item.description;


      // 조립
      textBox.appendChild(title);
      textBox.appendChild(description);

      row.appendChild(image);
      row.appendChild(textBox);

      details.appendChild(row);

    });

  }


  // ==================================
  // 사진 클릭 이벤트
  // ==================================

  roomButtons.forEach((button) => {

    button.addEventListener("click", () => {

      const selectedStyle =
        button.dataset.style;

      selectInterior(selectedStyle);

    });

  });


  // 처음에는 Retro Maximalism 선택
  selectInterior("retro");

})();

// ======================================
// SCENE 06
// ACCORDION INTERACTION
// ======================================

(() => {

  const scene = document.getElementById("scene06");

  if (!scene) return;

  const items = scene.querySelectorAll(
    ".scene06-item"
  );

  // 현재 열린 항목
  let activeItem = null;


  // 항목 열고 닫기
  function selectItem(selectedItem) {

    // 이미 열린 항목이면 닫기
    const isSame = activeItem === selectedItem;

    // 모든 항목 닫기
    items.forEach((item) => {

      item.classList.remove("is-open");

      const button = item.querySelector(
        ".scene06-button"
      );

      const answer = item.querySelector(
        ".scene06-answer"
      );

      button.setAttribute(
        "aria-expanded",
        "false"
      );

      answer.setAttribute(
        "aria-hidden",
        "true"
      );

    });


    // 같은 항목을 다시 클릭했으면
    // 닫힌 상태로 유지
    if (isSame) {
      activeItem = null;
      return;
    }


    // 새로운 항목 열기
    selectedItem.classList.add("is-open");

    const button = selectedItem.querySelector(
      ".scene06-button"
    );

    const answer = selectedItem.querySelector(
      ".scene06-answer"
    );

    button.setAttribute(
      "aria-expanded",
      "true"
    );

    answer.setAttribute(
      "aria-hidden",
      "false"
    );

    activeItem = selectedItem;

  }


  // 클릭 이벤트 연결
  items.forEach((item) => {

    const button = item.querySelector(
      ".scene06-button"
    );

    button.addEventListener("click", () => {

      selectItem(item);

    });

  });

})();

// ======================================
// SCENE 07
// A / B / C INTERIOR SWITCH
// ======================================

(() => {

  const scene = document.getElementById("scene07");

  if (!scene) return;

  const folder = "./images/scene07/";


  // HTML 요소
  const tabs = scene.querySelectorAll(".scene07-tab");

  const background = document.getElementById(
    "scene07-background"
  );

  const headline = document.getElementById(
    "scene07-headline"
  );

  const gallery = scene.querySelector(
    ".scene07-gallery"
  );

  const topImage = document.getElementById(
    "scene07-top"
  );

  const frontImage = document.getElementById(
    "scene07-front"
  );

  const mood = document.getElementById(
    "scene07-mood-text"
  );

  const palette = document.getElementById(
    "scene07-palette"
  );

  const details = document.getElementById(
    "scene07-details"
  );


  // ==================================
  // A / B / C 스타일별 데이터
  // ==================================

  const interiorData = {


    // 01. MINIMAL NATURAL
    a: {

      name: "Minimal Natural",

      title:
        "자연 소재와 식물로 꾸민 편안한 휴식 공간",

      bg: "a_bg.png",
      bgOpacity: 1,

      top: "a_top.png",
      front: "a_front.png",

      mood:
        "따뜻함 · 편안함 · 자연스러움",

      colors: [
        "#EEE6D3",
        "#80602D",
        "#8BAE75",
        "#D6AF7E"
      ],

      details: [
        {
          name: "우드",
          image: "a_front.png",
          position: "75% 65%"
        },
        {
          name: "식물",
          image: "a_front.png",
          position: "95% 45%"
        },
        {
          name: "아트 포스터",
          image: "a_front.png",
          position: "15% 35%"
        }
      ]

    },


    // 02. INDUSTRIAL STUDIO
    b: {

      name: "Industrial Studio",

      title:
        "금속과 우드가 어우러진 차분한 작업 공간",

      bg: "b_bg.png",
      bgOpacity: 0.3,

      top: "b_top.png",
      front: "b_front.png",

      mood:
        "도시적 · 차분함 · 실용적",

      colors: [
        "#34312E",
        "#A49A8F",
        "#835936",
        "#D5BDA3"
      ],

      details: [
        {
          name: "금속 선반",
          image: "b_front.png",
          position: "49% 40%"
        },
        {
          name: "트랙 조명",
          image: "b_front.png",
          position: "50% 0%"
        },
        {
          name: "콘크리트",
          image: "b_front.png",
          position: "0% 25%"
        }
      ]

    },


    // 03. RETRO ECLECTIC
    c: {

      name: "Retro Eclectic",

      title:
        "컬러와 패턴으로 완성한 개성 있는 공간",

      bg: "c_bg.png",
      bgOpacity: 0.3,

      top: "c_top.png",
      front: "c_front.png",

      mood:
        "경쾌함 · 개성 · 생동감",

      colors: [
        "#35492B",
        "#B87732",
        "#EAD5B6",
        "#305A86"
      ],

      details: [
        {
          name: "체크 패턴 러그",
          image: "c_top.png",
          position: "50% 50%"
        },
        {
          name: "레트로 소품",
          image: "c_front.png",
          position: "53% 75%"
        },
        {
          name: "컬러 패브릭",
          image: "c_front.png",
          position: "95% 75%"
        }
      ]

    }

  };


  // ==================================
  // 스타일 화면 변경
  // ==================================

  let currentStyle = "a";
  let changeTimer = null;


  function renderStyle(styleKey) {

    const data = interiorData[styleKey];

    if (!data) return;


    // 1. A / B / C 버튼 강조
    tabs.forEach((tab) => {

      const active =
        tab.dataset.style === styleKey;

      tab.classList.toggle("is-active", active);

      tab.setAttribute(
        "aria-pressed",
        String(active)
      );

    });


    // 2. 배경 이미지와 불투명도
    background.src = folder + data.bg;

    background.style.opacity =
      data.bgOpacity;


    // 3. 상단 제목
    headline.textContent = data.title;


    // 4. 평면 사진과 정면 사진
    topImage.src = folder + data.top;
    frontImage.src = folder + data.front;

    topImage.alt =
      data.name + " 평면 이미지";

    frontImage.alt =
      data.name + " 정면 이미지";


    // 5. MOOD
    mood.textContent = data.mood;


    // 6. PALETTE
    palette.replaceChildren();

    data.colors.forEach((color) => {

      const swatch = document.createElement("div");

      swatch.className = "scene07-color";

      swatch.style.backgroundColor = color;
      swatch.title = color;

      palette.appendChild(swatch);

    });


    // 7. DETAILS
    details.replaceChildren();

    data.details.forEach((detail) => {

      const item = document.createElement("div");

      item.className = "scene07-detail";


      // 사진 일부를 확대해 표시
      const image = document.createElement("div");

      image.className = "scene07-detail-image";

      image.style.backgroundImage =
        `url("${folder + detail.image}")`;

      image.style.backgroundPosition =
        detail.position;

      image.setAttribute("role", "img");
      image.setAttribute("aria-label", detail.name);


      // 소품 이름
      const label = document.createElement("span");

      label.className = "scene07-detail-label";

      label.textContent = detail.name;


      item.appendChild(image);
      item.appendChild(label);

      details.appendChild(item);

    });


    currentStyle = styleKey;

  }


  // ==================================
  // A / B / C 클릭 이벤트
  // ==================================

  tabs.forEach((tab) => {

    tab.addEventListener("click", () => {

      const selectedStyle = tab.dataset.style;

      if (selectedStyle === currentStyle) {
        return;
      }

      // 버튼을 빠르게 눌러도 오류 없도록
      clearTimeout(changeTimer);

      // 기존 사진 살짝 페이드아웃
      gallery.classList.add("is-changing");

      changeTimer = setTimeout(() => {

        // 선택한 인테리어로 변경
        renderStyle(selectedStyle);

        // 새 사진 등장
        gallery.classList.remove("is-changing");

      }, 200);

    });

  });


  // ==================================
  // 초기 화면은 A
  // ==================================

  renderStyle("a");

})();

// ======================================
// SCENE 08
// CLOSING ANIMATION
// ======================================

(() => {

  const scene = document.getElementById("scene08");

  if (!scene) return;


  // 검은색 레이어
  const overlay = scene.querySelector(
    ".scene08-overlay"
  );

  // 마지막 문구
  const message = scene.querySelector(
    ".scene08-message"
  );

  // 처음으로 돌아가기 버튼
  const backButton = document.getElementById(
    "scene08-back"
  );


  // ==================================
  // 불투명도 설정
  // ==================================

  // 최종 검은색 불투명도
  // 0.6 = 60%
  const MAX_DARKNESS = 0.6;


  // 0~1 사이로 제한
  function clamp(value) {
    return Math.max(0, Math.min(1, value));
  }


  // 부드럽게 변화시키는 함수
  function smooth(start, end, value) {

    const t = clamp(
      (value - start) / (end - start)
    );

    return t * t * (3 - 2 * t);
  }


  // SCENE 08 스크롤 진행도
  function getProgress() {

    const rect = scene.getBoundingClientRect();

    const distance =
      scene.offsetHeight - window.innerHeight;

    if (distance <= 0) return 0;

    return clamp(
      -rect.top / distance
    );
  }


  // ==================================
  // 스크롤 애니메이션
  // ==================================

  function updateScene08() {

    const progress = getProgress();


    // STEP 01.
    // 8% ~ 48%
    // 사진 위 검은색이 서서히 덮임
    const darkness = smooth(
      0.08,
      0.48,
      progress
    );

    overlay.style.opacity =
      darkness * MAX_DARKNESS;


    // STEP 02.
    // 44% ~ 68%
    // 중앙 문구가 서서히 등장
    const textOpacity = smooth(
      0.44,
      0.68,
      progress
    );

    message.style.opacity = textOpacity;


    // STEP 03.
    // 70% ~ 87%
    // 처음으로 돌아가기 버튼 등장
    const buttonOpacity = smooth(
      0.70,
      0.87,
      progress
    );

    backButton.style.opacity =
      buttonOpacity;

    backButton.style.pointerEvents =
      buttonOpacity > 0.95
        ? "auto"
        : "none";

  }


  // ==================================
  // 스크롤 이벤트
  // ==================================

  let ticking = false;

  function requestUpdate() {

    if (ticking) return;

    ticking = true;

    requestAnimationFrame(() => {

      updateScene08();

      ticking = false;

    });
  }


  window.addEventListener(
    "scroll",
    requestUpdate,
    { passive: true }
  );

  window.addEventListener(
    "resize",
    requestUpdate
  );


  // ==================================
  // 처음으로 돌아가기
  // ==================================

  backButton.addEventListener("click", () => {

    const firstScene =
      document.getElementById("scene01");

    if (firstScene) {

      firstScene.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

    } else {

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

    }

  });


  // 처음 실행
  updateScene08();

})();

/* =========================================
   SCENE 07-1 / MY SPACE
   가구 7종 × 색상 3종 (총 21개 PNG)
   배치 · 이동 · 회전 · 색상 · 크기 · 조명
========================================= */

(() => {
  const scene = document.getElementById("scene07-1");
  if (!scene) return;

  const $ = (selector) => scene.querySelector(selector);
  const imageFolder = "./images/scene07-1/";


  // =========================================
  // 1. 가구 7종 / 색상별 PNG 연결
  // =========================================

  const furniture = [
    {
      type: "bed",
      name: "침대",
      group: "bed",
      w: 24,
      h: 35,
      variants: [
        {
          id: "beige",
          label: "베이지",
          color: "#d8c4a7",
          file: "bed_beige.png"
        },
        {
          id: "olive",
          label: "올리브",
          color: "#89916f",
          file: "bed_olive.png"
        },
        {
          id: "blue",
          label: "블루",
          color: "#8ba7c6",
          file: "bed_blue.png"
        }
      ]
    },

    {
      type: "desk",
      name: "책상",
      group: "desk",
      w: 34,
      h: 19,
      variants: [
        {
          id: "lightwood",
          label: "밝은 우드",
          color: "#e5c6a0",
          file: "desk_lightwood.png"
        },
        {
          id: "walnut",
          label: "월넛",
          color: "#75513c",
          file: "desk_walnut.png"
        },
        {
          id: "white",
          label: "화이트",
          color: "#f1f0e9",
          file: "desk_white.png"
        }
      ]
    },

    {
      type: "chair",
      name: "의자",
      group: "chair",
      w: 18,
      h: 19,
      variants: [
        {
          id: "cream",
          label: "크림",
          color: "#e9e2d7",
          file: "chair_cream.png"
        },
        {
          id: "brown",
          label: "브라운",
          color: "#87664f",
          file: "chair_brown.png"
        },
        {
          id: "gray",
          label: "그레이",
          color: "#9c9c9c",
          file: "chair_gray.png"
        }
      ]
    },

    {
      type: "sofa",
      name: "소파",
      group: "sofa",
      w: 36,
      h: 23,
      variants: [
        {
          id: "ivory",
          label: "아이보리",
          color: "#e8ded0",
          file: "sofa_ivory.png"
        },
        {
          id: "khaki",
          label: "카키",
          color: "#898d6c",
          file: "sofa_khaki.png"
        },
        {
          id: "terracotta",
          label: "테라코타",
          color: "#b76c51",
          file: "sofa_terracotta.png"
        }
      ]
    },

    // 식물 - 화분 색상 3종
    {
      type: "plant",
      name: "식물",
      group: "other",
      w: 18,
      h: 18,
      variants: [
        {
          id: "cream",
          label: "크림 화분",
          color: "#e9e0cd",
          file: "plant_cream.png"
        },
        {
          id: "gray",
          label: "그레이 화분",
          color: "#9b9d9c",
          file: "plant_gray.png"
        },
        {
          id: "terracotta",
          label: "테라코타 화분",
          color: "#bd795a",
          file: "plant_terracotta.png"
        }
      ]
    },

    // 러그 - 색상 3종
    {
      type: "rug",
      name: "러그",
      group: "other",
      w: 41,
      h: 29,
      variants: [
        {
          id: "beige",
          label: "베이지",
          color: "#ddcbb2",
          file: "rug_beige.png"
        },
        {
          id: "olive",
          label: "올리브",
          color: "#8c936e",
          file: "rug_olive.png"
        },
        {
          id: "blue",
          label: "블루",
          color: "#91abc0",
          file: "rug_blue.png"
        }
      ]
    },

    // 수납장 - 색상 3종
    {
      type: "cabinet",
      name: "수납장",
      group: "other",
      w: 29,
      h: 17,
      variants: [
        {
          id: "lightwood",
          label: "밝은 우드",
          color: "#dfbd94",
          file: "cabinet_lightwood.png"
        },
        {
          id: "walnut",
          label: "월넛",
          color: "#73503b",
          file: "cabinet_walnut.png"
        },
        {
          id: "white",
          label: "화이트",
          color: "#eeede8",
          file: "cabinet_white.png"
        }
      ]
    }
  ];


  // =========================================
  // 2. 기본 설정
  // =========================================

  const furnitureByType = Object.fromEntries(
    furniture.map((entry) => [entry.type, entry])
  );

  const floorColors = [
    "#f7f5f1",
    "#ecd9bc",
    "#c9cac9",
    "#99775e"
  ];

  const lightColors = {
    warm: {
      color: "#ffd29c",
      opacity: 0.21
    },

    neutral: {
      color: "#fff4df",
      opacity: 0.12
    },

    cool: {
      color: "#c6dfff",
      opacity: 0.20
    }
  };


  // =========================================
  // 3. HTML 요소 가져오기
  // =========================================

  const room = $("#ms-room");
  const itemLayer = $("#ms-items");
  const catalog = $("#ms-catalog");

  const colors = $("#ms-colors");
  const sizeInput = $("#ms-size");
  const sizeValue = $("#ms-size-value");

  const selectedName = $("#ms-selected-name");

  const brightnessInput = $("#ms-brightness");
  const brightnessValue = $("#ms-brightness-value");


  // =========================================
  // 4. 현재 상태
  // =========================================

  let items = [];
  let selectedId = null;
  let nextId = 1;

  let floorIndex = 0;
  let temperature = "warm";
  let brightness = 80;
  let zoom = 100;

  let currentFilter = "all";

  let history = [];
  let historyIndex = -1;

  let libraryDrag = null;
  let furnitureDrag = null;
  let dragGhost = null;


  const clamp = (value, min, max) =>
    Math.min(max, Math.max(min, value));

  const selectedItem = () =>
    items.find((item) => item.id === selectedId);

  const getDefinition = (item) =>
    furnitureByType[item.type];


  // =========================================
  // 5. 가구 이미지 표시
  // =========================================

  function imageMarkup(type, variantId) {

    const definition = furnitureByType[type];

    const variant =
      definition.variants.find(
        (v) => v.id === variantId
      ) || definition.variants[0];

    return `
      <img
        src="${imageFolder}${variant.file}"
        alt=""
        draggable="false"
      >
    `;

  }


  // =========================================
  // 6. 가구가 방 밖으로 나가지 않도록
  // =========================================

  function keepInside(item, x, y) {

    const def = getDefinition(item);

    const isQuarterTurn =
      item.rotation % 180 !== 0;

    const width =
      (isQuarterTurn ? def.h : def.w)
      * item.scale / 100;

    const height =
      (isQuarterTurn ? def.w : def.h)
      * item.scale / 100;

    return {
      x: clamp(x, width / 2, 100 - width / 2),
      y: clamp(y, height / 2, 100 - height / 2)
    };

  }


  function pointInRoom(clientX, clientY) {

    const r = itemLayer.getBoundingClientRect();

    return (
      clientX >= r.left &&
      clientX <= r.right &&
      clientY >= r.top &&
      clientY <= r.bottom
    );

  }


  function toRoomPercent(clientX, clientY) {

    const r = itemLayer.getBoundingClientRect();

    return {
      x: (clientX - r.left) / r.width * 100,
      y: (clientY - r.top) / r.height * 100
    };

  }


  // =========================================
  // 7. 왼쪽 가구 목록 생성
  // =========================================

  function renderCatalog() {

    catalog.innerHTML = "";

    furniture
      .filter(
        (def) =>
          currentFilter === "all" ||
          def.group === currentFilter
      )
      .forEach((def) => {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "ms-product";

        button.dataset.type = def.type;

        button.setAttribute(
          "aria-label",
          `${def.name} 추가`
        );

        // 대표 색상 하나씩만 표시
        button.innerHTML = `
          <span class="ms-product-picture">
            ${imageMarkup(def.type)}
          </span>

          <span class="ms-product-name">
            ${def.name}
          </span>
        `;


        // 가구 드래그 시작
        button.addEventListener("pointerdown", (event) => {

          if (event.button !== 0) return;

          event.preventDefault();

          libraryDrag = {
            pointerId: event.pointerId,
            type: def.type,
            x: event.clientX,
            y: event.clientY,
            moved: false
          };

        });


        // 키보드 Enter / Space로 가구 추가
        button.addEventListener("click", (event) => {

          if (event.detail === 0) {
            addItem(def.type, 50, 50);
          }

        });


        catalog.appendChild(button);

      });

  }


  // =========================================
  // 8. 가구 추가
  // =========================================

  function addItem(type, x, y) {

    const def = furnitureByType[type];

    const item = {
      id: nextId++,

      type,

      variant: def.variants[0].id,

      x,
      y,

      rotation: 0,
      scale: 100
    };


    // 방 안으로 위치 제한
    Object.assign(
      item,
      keepInside(item, x, y)
    );

    items.push(item);

    selectedId = item.id;

    renderPieces();
    renderInspector();
    commit();

  }


  // =========================================
  // 9. 중앙 방에 가구 표시
  // =========================================

  function renderPieces() {

    itemLayer.innerHTML = "";

    // 러그는 다른 가구 아래쪽에 배치
    const ordered = [...items].sort(
      (a, b) =>
        Number(a.type !== "rug") -
        Number(b.type !== "rug")
    );

    ordered.forEach((item) => {

      const def = getDefinition(item);

      const button = document.createElement("button");

      button.type = "button";

      button.className =
        "ms-piece" +
        (
          selectedId === item.id
            ? " ms-selected"
            : ""
        );

      button.dataset.id = item.id;
      button.dataset.type = item.type;

      button.style.left = item.x + "%";
      button.style.top = item.y + "%";

      button.style.width =
        (def.w * item.scale / 100) + "%";

      button.style.height =
        (def.h * item.scale / 100) + "%";

      button.style.setProperty(
        "--ms-rotation",
        item.rotation + "deg"
      );


      // 선택 상태와 관계없이 러그는 아래
      button.style.setProperty(
        "z-index",
        item.type === "rug" ? "1" : "3",
        item.type === "rug" ? "important" : ""
      );


      button.setAttribute(
        "aria-label",
        `${def.name} 선택 및 이동`
      );


      // 색상에 맞는 PNG 표시
      button.innerHTML = `
        <span class="ms-piece-visual">
          ${imageMarkup(item.type, item.variant)}
        </span>
      `;

      itemLayer.appendChild(button);

    });

  }


  // =========================================
  // 10. 선택한 가구 강조
  // =========================================

  function refreshSelection() {

    itemLayer
      .querySelectorAll(".ms-piece")
      .forEach((piece) => {

        piece.classList.toggle(
          "ms-selected",
          Number(piece.dataset.id) === selectedId
        );

      });

  }


  // =========================================
  // 11. 오른쪽 가구 편집 패널
  // =========================================

  function renderInspector() {

    const item = selectedItem();

    const enabled = Boolean(item);


    // 선택한 가구 이름
    selectedName.textContent = enabled
      ? `${getDefinition(item).name} 선택됨`
      : "가구를 선택해 주세요.";


    // 버튼 활성화
    $("#ms-rotate-left").disabled = !enabled;
    $("#ms-rotate-right").disabled = !enabled;
    $("#ms-delete").disabled = !enabled;

    sizeInput.disabled = !enabled;

    sizeInput.value = item?.scale ?? 100;

    sizeValue.textContent =
      (item?.scale ?? 100) + "%";


    // 색상 버튼 생성
    colors.innerHTML = "";


    if (!item) {

      colors.innerHTML = `
        <span class="ms-muted">
          가구를 선택하면 색상이 표시됩니다.
        </span>
      `;

    } else {

      getDefinition(item).variants.forEach((variant) => {

        const button = document.createElement("button");

        button.type = "button";

        button.className =
          "ms-color-button" +
          (
            item.variant === variant.id
              ? " is-active"
              : ""
          );

        button.title = variant.label;

        button.setAttribute(
          "aria-label",
          variant.label
        );

        button.setAttribute(
          "aria-pressed",
          String(item.variant === variant.id)
        );

        button.style.setProperty(
          "--ms-color",
          variant.color
        );


        // 색상 변경 클릭
        button.addEventListener("click", () => {

          const current = selectedItem();

          if (!current) return;

          if (current.variant === variant.id) return;

          current.variant = variant.id;

          renderPieces();
          renderInspector();
          commit();

        });


        colors.appendChild(button);

      });

    }


    // 실행 취소 / 다시 실행 상태
    $("#ms-undo").disabled = historyIndex <= 0;

    $("#ms-redo").disabled =
      historyIndex >= history.length - 1;

  }


  // =========================================
  // 12. 바닥 색상 / 조명 설정
  // =========================================

  function renderRoomSettings() {

    // 바닥 색상
    room.style.setProperty(
      "--ms-floor",
      floorColors[floorIndex]
    );


    // 조명 색온도
    const light = lightColors[temperature];

    $("#ms-light-overlay").style.background = `
      radial-gradient(
        ellipse at 52% 8%,
        ${light.color} 0%,
        ${light.color}99 40%,
        transparent 90%
      )
    `;

    $("#ms-light-overlay").style.opacity =
      String(light.opacity);


    // 밝기
    $("#ms-dark-overlay").style.opacity =
      String(
        (100 - brightness) / 100 * 0.72
      );


    brightnessInput.value = brightness;

    brightnessValue.textContent =
      brightness + "%";


    // 선택된 조명 버튼 강조
    scene
      .querySelectorAll("[data-temperature]")
      .forEach((button) => {

        const isActive =
          button.dataset.temperature === temperature;

        button.classList.toggle(
          "is-active",
          isActive
        );

        button.setAttribute(
          "aria-pressed",
          String(isActive)
        );

      });


    // 선택된 바닥 버튼 강조
    scene
      .querySelectorAll("[data-floor]")
      .forEach((button) => {

        button.classList.toggle(
          "is-active",
          Number(button.dataset.floor) === floorIndex
        );

      });

  }


  function renderAll() {

    renderPieces();
    renderRoomSettings();
    renderInspector();

  }


  // =========================================
  // 13. 실행 취소 / 다시 실행
  // =========================================

  function serialize() {

    return JSON.stringify({
      items,
      floorIndex,
      temperature,
      brightness,
      nextId
    });

  }


  function commit() {

    const snapshot = serialize();

    if (history[historyIndex] === snapshot) return;

    history = history.slice(
      0,
      historyIndex + 1
    );

    history.push(snapshot);

    historyIndex = history.length - 1;

    renderHistoryButtons();

  }


  function renderHistoryButtons() {

    $("#ms-undo").disabled = historyIndex <= 0;

    $("#ms-redo").disabled =
      historyIndex >= history.length - 1;

  }


  function restore(index) {

    if (index < 0 || index >= history.length) return;

    historyIndex = index;

    const snapshot = JSON.parse(history[index]);

    items = snapshot.items;
    floorIndex = snapshot.floorIndex;
    temperature = snapshot.temperature;
    brightness = snapshot.brightness;
    nextId = snapshot.nextId;

    selectedId = null;

    renderAll();

  }


  // =========================================
  // 14. 왼쪽 목록에서 가구 드래그
  // =========================================

  function showGhost(type, x, y) {

    if (!dragGhost) {

      dragGhost = document.createElement("div");

      dragGhost.className = "ms-drag-ghost";

      dragGhost.innerHTML = imageMarkup(type);

      document.body.appendChild(dragGhost);

    }

    dragGhost.style.left = x + "px";
    dragGhost.style.top = y + "px";

    room.classList.toggle(
      "ms-drop-target",
      pointInRoom(x, y)
    );

  }


  function removeGhost() {

    dragGhost?.remove();

    dragGhost = null;

    room.classList.remove("ms-drop-target");

  }


  // =========================================
  // 15. 중앙 방에서 가구 드래그
  // =========================================

  itemLayer.addEventListener("pointerdown", (event) => {

    const button = event.target.closest(".ms-piece");

    if (!button || event.button !== 0) return;

    event.preventDefault();
    event.stopPropagation();

    selectedId = Number(button.dataset.id);

    refreshSelection();
    renderInspector();

    const item = selectedItem();

    furnitureDrag = {

      pointerId: event.pointerId,

      id: item.id,

      x: event.clientX,
      y: event.clientY,

      originX: item.x,
      originY: item.y,

      moved: false,
      element: button

    };

    button.classList.add("ms-grabbing");

  });


  // 빈 바닥 선택 시 가구 선택 해제
  room.addEventListener("pointerdown", (event) => {

    if (event.target.closest(".ms-piece")) return;

    selectedId = null;

    refreshSelection();
    renderInspector();

  });


  // =========================================
  // 16. 마우스 이동 이벤트
  // =========================================

  window.addEventListener(
    "pointermove",
    (event) => {

      // 왼쪽 목록에서 드래그
      if (
        libraryDrag?.pointerId === event.pointerId
      ) {

        const distance = Math.hypot(
          event.clientX - libraryDrag.x,
          event.clientY - libraryDrag.y
        );

        if (distance > 7) {
          libraryDrag.moved = true;
        }

        if (libraryDrag.moved) {

          showGhost(
            libraryDrag.type,
            event.clientX,
            event.clientY
          );

        }

      }


      // 방 안에서 가구 이동
      if (
        furnitureDrag?.pointerId === event.pointerId
      ) {

        const drag = furnitureDrag;

        const item = items.find(
          (entry) => entry.id === drag.id
        );

        if (!item) return;

        const bounds =
          itemLayer.getBoundingClientRect();

        const deltaX =
          (event.clientX - drag.x) /
          bounds.width * 100;

        const deltaY =
          (event.clientY - drag.y) /
          bounds.height * 100;


        if (
          Math.hypot(deltaX, deltaY) > 0.4
        ) {
          drag.moved = true;
        }


        const next = keepInside(
          item,
          drag.originX + deltaX,
          drag.originY + deltaY
        );


        item.x = next.x;
        item.y = next.y;

        drag.element.style.left =
          next.x + "%";

        drag.element.style.top =
          next.y + "%";

      }

    },
    { passive: true }
  );


  // =========================================
  // 17. 마우스를 놓았을 때
  // =========================================

  window.addEventListener("pointerup", (event) => {

    // 왼쪽 목록에서 가져온 가구
    if (
      libraryDrag?.pointerId === event.pointerId
    ) {

      const drag = libraryDrag;


      // 클릭만 했으면 방 중앙에 추가
      if (!drag.moved) {

        const offset = items.length % 3;

        addItem(
          drag.type,
          44 + offset * 6,
          38 + offset * 6
        );

      } else if (
        pointInRoom(event.clientX, event.clientY)
      ) {

        // 드래그한 위치에 추가
        const point = toRoomPercent(
          event.clientX,
          event.clientY
        );

        addItem(
          drag.type,
          point.x,
          point.y
        );

      }


      libraryDrag = null;

      removeGhost();

    }


    // 중앙 방의 가구 이동 종료
    if (
      furnitureDrag?.pointerId === event.pointerId
    ) {

      furnitureDrag.element.classList.remove(
        "ms-grabbing"
      );

      if (furnitureDrag.moved) {
        commit();
      }

      furnitureDrag = null;

    }

  });


  // 드래그 취소
  window.addEventListener("pointercancel", () => {

    if (furnitureDrag?.moved) {
      commit();
    }

    libraryDrag = null;
    furnitureDrag = null;

    removeGhost();
    renderPieces();

  });


  // =========================================
  // 18. 가구 목록 필터
  // =========================================

  $("#ms-filters").addEventListener("click", (event) => {

    const button = event.target.closest(
      "[data-filter]"
    );

    if (!button) return;

    currentFilter = button.dataset.filter;


    scene
      .querySelectorAll("[data-filter]")
      .forEach((filterButton) => {

        filterButton.classList.toggle(
          "is-active",
          filterButton === button
        );

      });


    renderCatalog();

  });


  // =========================================
  // 19. 가구 90도 회전
  // =========================================

  function rotate(degrees) {

    const item = selectedItem();

    if (!item) return;

    item.rotation =
      (item.rotation + degrees + 360) % 360;


    Object.assign(
      item,
      keepInside(item, item.x, item.y)
    );

    renderPieces();
    commit();

  }


  $("#ms-rotate-left").addEventListener(
    "click",
    () => rotate(-90)
  );

  $("#ms-rotate-right").addEventListener(
    "click",
    () => rotate(90)
  );


  // =========================================
  // 20. 가구 크기 변경
  // =========================================

  sizeInput.addEventListener("input", () => {

    const item = selectedItem();

    if (!item) return;

    item.scale = Number(sizeInput.value);


    Object.assign(
      item,
      keepInside(item, item.x, item.y)
    );


    sizeValue.textContent =
      item.scale + "%";

    renderPieces();

  });


  sizeInput.addEventListener("change", commit);


  // =========================================
  // 21. 선택한 가구 삭제
  // =========================================

  $("#ms-delete").addEventListener("click", () => {

    if (selectedId === null) return;

    items = items.filter(
      (item) => item.id !== selectedId
    );

    selectedId = null;

    renderPieces();
    renderInspector();
    commit();

  });


  // =========================================
  // 22. 전체 초기화
  // =========================================

  $("#ms-reset").addEventListener("click", () => {

    items = [];
    selectedId = null;
    nextId = 1;

    floorIndex = 0;
    temperature = "warm";
    brightness = 80;
    zoom = 100;

    renderAll();
    updateZoom();
    commit();

  });


  // =========================================
  // 23. 실행 취소 / 다시 실행
  // =========================================

  $("#ms-undo").addEventListener("click", () => {

    restore(historyIndex - 1);

  });


  $("#ms-redo").addEventListener("click", () => {

    restore(historyIndex + 1);

  });


  // =========================================
  // 24. 조명 색온도 변경
  // =========================================

  $("#ms-temperatures").addEventListener(
    "click",
    (event) => {

      const button = event.target.closest(
        "[data-temperature]"
      );

      if (!button) return;

      temperature = button.dataset.temperature;

      renderRoomSettings();
      commit();

    }
  );


  // =========================================
  // 25. 조명 밝기 변경
  // =========================================

  brightnessInput.addEventListener("input", () => {

    brightness = Number(
      brightnessInput.value
    );

    renderRoomSettings();

  });


  brightnessInput.addEventListener(
    "change",
    commit
  );


  // =========================================
  // 26. 바닥 색상 변경
  // =========================================

  $("#ms-floors").addEventListener("click", (event) => {

    const button = event.target.closest(
      "[data-floor]"
    );

    if (!button) return;

    floorIndex = Number(button.dataset.floor);

    renderRoomSettings();
    commit();

  });


  // =========================================
  // 27. 방 도면 확대 / 축소
  // =========================================

  function updateZoom() {

    room.style.width = zoom + "%";

    $("#ms-zoom-label").textContent =
      zoom + "%";

    $("#ms-zoom-out").disabled =
      zoom <= 80;

    $("#ms-zoom-in").disabled =
      zoom >= 120;

  }


  $("#ms-zoom-out").addEventListener("click", () => {

    zoom = clamp(
      zoom - 10,
      80,
      120
    );

    updateZoom();

  });


  $("#ms-zoom-in").addEventListener("click", () => {

    zoom = clamp(
      zoom + 10,
      80,
      120
    );

    updateZoom();

  });


  // =========================================
  // 28. 첫 화면 실행
  // =========================================

  renderCatalog();
  renderAll();
  commit();
  updateZoom();

})();
