// ============================================================
// Okrr Art Agency — 프로젝트 데이터
// upcoming: 홈 화면 Upcoming Project 영역에 노출되는 프로젝트
// ============================================================

export const projects = [
  {
    id: 1,
    upcoming: true,
    title: 'CONTINUE: What comes Next?',
    subtitle: '당신의 색으로 만들어질 다음 장면은 무엇일까요?',
    artists: '김동형, 이동구, 전예진, 진형',
    period: '11월 28-29일 (토, 일)',
    hours: '10:00 - 20:00',
    venue: '창덕궁길 83-1 (플레이스비원)',
    image: '/images/continue-poster.jpg',
    link: 'https://theo-demo.vercel.app/show',
    linkLabel: '전시 자세히 보기 →',
  },
]

export const upcomingProject = projects.find((p) => p.upcoming)
