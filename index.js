// 1. 필요한 HTML 요소들을 변수에 할당
const startPage = document.querySelector("#start-page");
const qnaPage = document.querySelector("#qna-page");
const resultPage = document.querySelector("#result-page");
const startButton = document.querySelector("#start-btn");
const progress = document.querySelector("#progress");
const questionTitle = document.querySelector("#question-title");
const answerBox = document.querySelector("#answer-box");
const resultTitle = document.querySelector("#result-title");
const resultImg = document.querySelector("#result-img");
const resultDesc = document.querySelector("#result-desc");
const resultMore = document.querySelector("#result-more");
const retryButton = document.querySelector("#retry-btn");

const shareBtn = document.querySelector("#shareBtn");

// 2. 질문/결과 데이터 정의 (배열과 객체)
const questions = [
  {
    q: "강아지상 vs 고양이상",
    a: [
      { text: "강아지상", type: ["jiheon", "jiwon", "hayoung"] },
      {
        text: "고양이상",
        type: ["chaeyoung", "nakyeong"],
      },
    ],
  },
  {
    q: "아이돌의 키는 얼마정도인 것이 취향인가요?",
    a: [
      {
        text: "165 미만",
        type: ["nakyeong", "jiwon"],
      },
      { text: "165 이상", type: ["hayoung", "chaeyoung", "jiheon"] },
    ],
  },
  {
    q: "매력적으로 느끼는 포인트는 무엇인가요?",
    a: [
      {
        text: "춤",
        type: ["hayoung", "chaeyoung"],
      },
      {
        text: "노래",
        type: ["hayoung", "jiwon"],
      },
      {
        text: "비쥬얼",
        type: ["jiheon", "chaeyoung", "nakyeong"],
      },
    ],
  },
  {
    q: "매력적으로 느끼는 성격은 무엇인가요?",
    a: [
      {
        text: "이상주의자",
        type: ["hayoung"],
      },
      {
        text: "전략가",
        type: ["jiwon"],
      },
      {
        text: "예술가",
        type: ["chaeyoung"],
      },
      {
        text: "사색가",
        type: ["nakyeong"],
      },
      {
        text: "이타주의자",
        type: ["jiheon"],
      },
    ],
  },
];

const results = {
  hayoung: {
    title: "송하영",
    description:
      "팀의 따뜻한 리더로, 섬세하고 배려심 깊은 성격으로 멤버들을 이끄는 중심축! 안정감 있는 보컬과 진솔한 매력으로 팬들에게 든든함을 준다",
    image: "./images/송하영.webp",
    insta: "https://www.instagram.com/shy9_29/",
  },
  jiwon: {
    title: "박지원",
    description:
      "파워풀한 메인보컬로, 폭발적인 성량과 감각적인 가창으로 무대를 압도하는 보컬리스트! 솔직하고 유쾌한 에너지로 분위기를 환하게 만든다",
    image: "./images/박지원.webp",
    insta: "https://www.instagram.com/xjiwonparkx/",
  },
  chaeyoung: {
    title: "이채영",
    description:
      "카리스마 퍼포머로, 강렬한 댄스와 무대 장악력으로 팬들을 사로잡는 퍼포먼스 퀸! 밝고 에너제틱한 성격으로 팀의 활력을 책임진다.",
    image: "./images/이채영.webp",
    insta: "https://www.instagram.com/chaengrang_/",
  },
  nakyeong: {
    title: "이나경",
    description:
      "청순한 비주얼 센터로, 청아한 비주얼과 차분한 매력이 돋보이며, 드라마·예능에서도 활약 중! 무대에서는 은근히 카리스마를 발산한다.",
    image: "./images/이나경.webp",
    insta: "https://www.instagram.com/blossomlng_0/",
  },
  jiheon: {
    title: "백지헌",
    description:
      "막내 프린세스로, 풋풋하면서도 당당한 매력으로 사랑받는 멤버! 특유의 청량함과 카리스마가 공존하며, 팬들에게 ‘믿고 보는 막내’로 자리매김했다.",
    image: "./images/백지헌.webp",
    insta: "https://www.instagram.com/jiheonnibaek/",
  },
};

// 3. 테스트 진행 관련 변수 설정
let qnaIndex = 0;
let score = { hayoung: 0, jiwon: 0, chaeyoung: 0, nakyeong: 0, jiheon: 0 };

// 4. 시작 버튼 클릭 이벤트 처리
startButton.addEventListener("click", () => {
  startPage.classList.remove("active");
  qnaPage.classList.add("active");
  goNext(qnaIndex);
});

// 5. 질문 화면 렌더링 함수
function goNext(index) {
  // 모든 질문이 끝나면 result 화면으로 이동
  if (index === questions.length) {
    goResult();
    return;
  }
  // index번째 질문을 불러옴
  questionTitle.textContent = questions[index].q;

  // 이전 질문의 응답 선택지들을 초기화하고, 현 질문의 모든 응답 선택지들을 버튼으로 띄움.
  answerBox.innerHTML = "";
  questions[index].a.forEach((answer) => {
    const answerButton = document.createElement("button");
    answerButton.classList.add("btn", "answer-btn");
    answerButton.textContent = answer.text;
    answerBox.appendChild(answerButton);

    // 답변 버튼에 클릭 이벤트 추가
    answerButton.addEventListener("click", () => {
      // 선택된 유형에 점수 추가
      answer.type.forEach((type) => {
        score[type] += 1;
      });
      goNext(index + 1);
    });
  });

  // 진행도(progress bar) 업데이트
  progress.style.width = ((index + 1) / (questions.length + 1)) * 100 + "%";
}

// 6. 결과 계산 및 표시 함수
function goResult() {
  qnaPage.classList.remove("active");
  resultPage.classList.add("active");

  // 가장 높은 점수를 받은 유형 찾기
  const name = ["hayoung", "jiwon", "chaeyoung", "nakyeong", "jiheon"];
  let max = -1;
  let finalType = "hayoung"; // 기본값
  name.forEach((n) => {
    if (score[n] > max) {
      max = score[n];
      finalType = n;
    }
  });

  // 결과 화면 업데이트
  const result = results[finalType];
  resultTitle.textContent = result.title;
  resultImg.src = result.image;
  resultDesc.textContent = result.description;
  resultMore.setAttribute("onclick", `window.open('${result.insta}')`);
}

// 7. 다시하기 버튼
retryButton.addEventListener("click", () => {
  qnaIndex = 0;
  score = { hayoung: 0, jiwon: 0, chaeyoung: 0, nakyeong: 0, jiheon: 0 };
  resultPage.classList.remove("active");
  startPage.classList.add("active");
});

// 8. 결과 공유
async function captureResultAsBlob() {
  const toHide = resultPage.querySelectorAll("button");
  toHide.forEach((el) => {
    return (
      (el.dataset._prevDisplay = el.style.display || ""),
      (el.style.display = "none")
    );
  });
  await document.fonts?.ready;

  const canvas = await html2canvas(resultPage, {
    useCORS: true,
    allowTaint: false,
    backgroundColor: "#ffffff", //solid bg
    scale: 2, // sharper img
  });

  toHide.forEach((el) => (el.style.display = el.dataset._prevDisplay));
  return new Promise((resolve) => canvas.toBlob(resolve, "image/png", 1.0));
}

async function shareResult() {
  const blob = await captureResultAsBlob();
  const file = new File([blob], "test-result.png", { type: "image/png" });

  // 1) Try native share with file (Android Chrome, iOS Safari 16.4+ etc.)
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({
        title: "테스트 결과",
        text: "내 테스트 결과를 공유해요!",
        files: [file],
      });
      return;
    } catch (e) {
      // user cancelled or share failed — fall through to download
      console.warn("Share failed or cancelled:", e);
    }
  }

  // 2) Fallback: download the image
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "test-result.png";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

shareBtn.addEventListener("click", shareResult);
