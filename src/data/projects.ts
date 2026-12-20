import type { WorkRole } from './workRoles'
import portfolioCover from '../assets/works/portfolio-2019/cover.jpg'
import yassgoCover from '../assets/works/yassgo/cover.jpg'
import taeyangdangCover from '../assets/works/taeyangdang-gmes/cover.jpg'
import dreamPlanCover from '../assets/works/dream-plan/cover.png'
import cancerInsuranceCover from '../assets/works/cancer-insurance/cover.jpg'
import marketingcraftCover from '../assets/works/marketingcraft-ai/cover.jpg'
import eatonCover from '../assets/works/eaton-design/cover.jpg'
import gajahCover from '../assets/works/gajah-tour/cover.jpg'
import disneyCover from '../assets/works/disney-fansite/cover.jpg'

export interface Project {
  id: string
  title: string
  subtitle: string
  summary: string
  client: string
  company?: string
  startDate: string
  endDate?: string
  workParts: readonly { label: string; role?: WorkRole }[]
  primaryRoles: readonly WorkRole[]
  participants: string
  collaboration: readonly string[]
  responsibilities: readonly string[]
  tools: readonly string[]
  technologies: readonly string[]
  cover?: { src: string; alt: string }
}

export const projects: readonly Project[] = [
  {
    id: 'skhynix-resource',
    title: 'SK hynix Resource',
    subtitle: 'PMS 리소스 기능 추가',
    summary: '기존 디자인 컴포넌트를 활용한 주요 화면 UI 구현 및 사내 프로젝트 소개 콘텐츠 디자인.',
    client: 'SK하이닉스',
    company: '아워콤',
    startDate: '2026-03',
    endDate: '2026-10',
    workParts: [
      { label: '웹퍼블리싱', role: 'publishing' },
      { label: '콘텐츠 디자인', role: 'design' },
    ],
    primaryRoles: ['publishing'],
    participants: '약 15명',
    collaboration: ['화면기획', '웹퍼블리싱', '개발'],
    responsibilities: ['주요 화면 UI 구현', '공통 컴포넌트 활용', '사내 프로젝트 소개 콘텐츠 디자인'],
    tools: ['VS Code', 'Git', 'Adobe XD'],
    technologies: ['React', 'Ant Design 기반 하이닉스 라이브러리', 'Sass'],
  },
  {
    id: 'portfolio-2019',
    title: 'PORTFOLIO 2019',
    subtitle: '2019 웹퍼블리셔 포트폴리오',
    summary: '강렬한 색과 폰트, 다양한 인터랙션을 활용하여 제작한 개인 반응형 포트폴리오.',
    client: '개인 프로젝트',
    startDate: '2019-06',
    endDate: '2019-06',
    workParts: [
      { label: '기획', role: 'plan' },
      { label: '디자인', role: 'design' },
      { label: '웹퍼블리싱', role: 'publishing' },
    ],
    primaryRoles: ['plan', 'design', 'publishing'],
    participants: '1명',
    collaboration: ['개인 작업'],
    responsibilities: ['사이트 기획', '디자인', '반응형 UI 구현', '인터랙션 구현'],
    tools: ['Sketch', 'Scout-App', 'Brackets', 'VS Code'],
    technologies: ['HTML5', 'CSS3', 'Sass', 'JavaScript', 'jQuery'],
    cover: { src: portfolioCover, alt: '2019 포트폴리오 대표 이미지' },
  },
  {
    id: 'yassgo',
    title: 'YASSGO',
    subtitle: '야스고 외국인 여행객 대상 서비스',
    summary: '다국어 홍보 웹사이트와 앱, 이메일 양식 및 서비스 홍보 콘텐츠를 제작한 프로젝트.',
    client: 'YASSGO',
    company: 'VIASIAGROUP',
    startDate: '2015-11',
    endDate: '2016-02',
    workParts: [
      { label: '디자인', role: 'design' },
      { label: '웹퍼블리싱', role: 'publishing' },
    ],
    primaryRoles: ['design', 'publishing'],
    participants: '4명',
    collaboration: ['기획', '디자인', '웹퍼블리싱', '앱 개발'],
    responsibilities: ['다국어 홍보사이트 기획 및 UI 구현', '앱 디자인', '이메일 디자인 및 퍼블리싱', 'USIM 패키지 및 홍보 콘텐츠 디자인'],
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Sketch', 'Zeplin', 'Scout-App', 'Brackets', 'Android Studio'],
    technologies: ['HTML5', 'CSS3', 'Sass', 'JavaScript', 'Java', 'jQuery'],
    cover: { src: yassgoCover, alt: 'YASSGO 대표 이미지' },
  },
  {
    id: 'taeyangdang-gmes',
    title: 'TAEYANGDANG G-MES',
    subtitle: '태양당인쇄 ERP 시스템',
    summary: '인쇄 공정과 업무 흐름을 분석하고 사무실과 현장에 맞는 ERP 및 태블릿 화면을 구현한 프로젝트.',
    client: '태양당인쇄',
    company: '미디어그램',
    startDate: '2017-04',
    endDate: '2019-02',
    workParts: [
      { label: '기획', role: 'plan' },
      { label: '디자인', role: 'design' },
      { label: '웹퍼블리싱', role: 'publishing' },
    ],
    primaryRoles: ['plan', 'design', 'publishing'],
    participants: '2명',
    collaboration: ['기획', 'UX/UI 디자인', '웹퍼블리싱', '개발'],
    responsibilities: ['사용자 인터뷰 및 업무 프로세스 분석', '화면기획', 'UX/UI 디자인', '어드민 및 모바일 UI 구현', '문서 작성'],
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Sketch', 'Zeplin', 'Scout-App', 'Brackets', 'VS Code', 'Eclipse'],
    technologies: ['HTML5', 'CSS3', 'Sass', 'JavaScript', 'Java', 'Angular', 'jQuery', 'Bootstrap 3', 'Beyond Admin Theme', 'Ionic 3'],
    cover: { src: taeyangdangCover, alt: '태양당인쇄 ERP 대표 이미지' },
  },
  {
    id: 'dream-plan',
    title: 'DREAM PLAN',
    subtitle: '드림플랜 랜딩페이지',
    summary: '영업용 DB 리스트 작성을 위해 제작한 원페이지 랜딩페이지.',
    client: '드림플랜',
    company: '미디어그램',
    startDate: '2018-03',
    endDate: '2018-03',
    workParts: [{ label: '웹퍼블리싱', role: 'publishing' }],
    primaryRoles: ['publishing'],
    participants: '3명',
    collaboration: ['기획', '디자인', '웹퍼블리싱'],
    responsibilities: ['원페이지 랜딩페이지 UI 구현'],
    tools: ['Adobe Photoshop', 'Scout-App', 'Brackets'],
    technologies: ['HTML5', 'CSS3', 'Sass', 'JavaScript', 'jQuery'],
    cover: { src: dreamPlanCover, alt: '드림플랜 대표 이미지' },
  },
  {
    id: 'cancer-insurance',
    title: '암보험바로비교',
    subtitle: '암보험 상담용 랜딩페이지',
    summary: '영업용 DB 리스트 작성을 위해 제작한 원페이지 랜딩페이지.',
    client: '암보험바로비교',
    company: '미디어그램',
    startDate: '2018-06',
    endDate: '2018-06',
    workParts: [{ label: '웹퍼블리싱', role: 'publishing' }],
    primaryRoles: ['publishing'],
    participants: '3명',
    collaboration: ['기획', '디자인', '웹퍼블리싱'],
    responsibilities: ['원페이지 랜딩페이지 UI 구현'],
    tools: ['Adobe Photoshop', 'Scout-App', 'Brackets'],
    technologies: ['HTML5', 'CSS3', 'Sass', 'JavaScript', 'jQuery'],
    cover: { src: cancerInsuranceCover, alt: '암보험바로비교 대표 이미지' },
  },
  {
    id: 'marketingcraft-ai',
    title: 'MARKETINGCRAFT AI',
    subtitle: '마케팅크래프트 AI 광고 비서 앱',
    summary: '키워드 광고 자동입찰 및 광고 리포트를 제공하는 광고 비서 서비스 기획과 앱 디자인.',
    client: '마케팅크래프트 AI',
    company: '미디어그램',
    startDate: '2018-10',
    endDate: '2018-10',
    workParts: [
      { label: '기획', role: 'plan' },
      { label: '디자인', role: 'design' },
    ],
    primaryRoles: ['plan', 'design'],
    participants: '2명',
    collaboration: ['시나리오 기획', '기획', '디자인'],
    responsibilities: ['서비스 기획', '앱 UI 디자인', 'BI 디자인'],
    tools: ['Adobe Illustrator', 'Sketch'],
    technologies: [],
    cover: { src: marketingcraftCover, alt: '마케팅크래프트 AI 대표 이미지' },
  },
  {
    id: 'eaton-design',
    title: 'EATONDESIGN',
    subtitle: '이튼디자인 홈페이지',
    summary: 'WordPress AVADA 테마를 활용하여 고객이 직접 편집할 수 있는 홈페이지를 제작한 프로젝트.',
    client: '이튼디자인',
    company: '미디어그램',
    startDate: '2017-12',
    endDate: '2017-12',
    workParts: [
      { label: '기획', role: 'plan' },
      { label: '디자인', role: 'design' },
      { label: '웹퍼블리싱', role: 'publishing' },
    ],
    primaryRoles: ['plan', 'design', 'publishing'],
    participants: '1명',
    collaboration: ['단독 작업'],
    responsibilities: ['홈페이지 기획 및 디자인', 'WordPress 테마와 플러그인 활용', '레이아웃 및 기능 구현'],
    tools: ['Adobe Illustrator', 'Sketch'],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'WordPress', 'AVADA'],
    cover: { src: eatonCover, alt: '이튼디자인 대표 이미지' },
  },
  {
    id: 'gajah-tour',
    title: 'GAJAHTOUR',
    subtitle: '가자투어 여행 가이드 서비스',
    summary: '발리 드라이버 가이드 서비스의 로고 및 웰컴박스 디자인, 어드민 화면 디자인과 UI 구현.',
    client: '가자투어',
    company: '미디어그램',
    startDate: '2018',
    endDate: '2018',
    workParts: [
      { label: '기획', role: 'plan' },
      { label: '디자인', role: 'design' },
      { label: '웹퍼블리싱', role: 'publishing' },
    ],
    primaryRoles: ['design', 'publishing'],
    participants: '4명',
    collaboration: ['기획', '디자인', '웹퍼블리싱', '개발'],
    responsibilities: ['로고 디자인', '기사 웰컴박스 패키지 디자인', '웹사이트 및 어드민 등록 화면 구성·퍼블리싱'],
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Sketch', 'Zeplin', 'Scout-App', 'Brackets', 'VS Code', 'Eclipse'],
    technologies: ['HTML5', 'CSS3', 'Sass', 'JavaScript', 'PHP', 'Angular', 'Bootstrap', 'WordPress', 'Ionic 3', 'jQuery'],
    cover: { src: gajahCover, alt: '가자투어 대표 이미지' },
  },
  {
    id: 'disney-fansite',
    title: 'DISNEY FAN SITE',
    subtitle: '디즈니 영화 팬사이트',
    summary: '영화별 테마와 애니메이션의 역동성을 다양한 모션으로 표현한 개인 학습 프로젝트.',
    client: '개인 프로젝트',
    startDate: '2015-09',
    endDate: '2015-09',
    workParts: [
      { label: '기획', role: 'plan' },
      { label: '디자인', role: 'design' },
      { label: '웹퍼블리싱', role: 'publishing' },
    ],
    primaryRoles: ['plan', 'design', 'publishing'],
    participants: '1명',
    collaboration: ['개인 작업'],
    responsibilities: ['영화별 콘텐츠 구성', '페이지 디자인', '웹퍼블리싱', '모션 구현'],
    tools: ['Adobe Photoshop', 'Brackets'],
    technologies: ['HTML5', 'CSS3', 'Sass', 'JavaScript', 'jQuery'],
    cover: { src: disneyCover, alt: '디즈니 팬사이트 대표 이미지' },
  },
]

export const sortedProjects = projects.toSorted((a, b) => {
  if (!a.endDate && b.endDate) return -1
  if (a.endDate && !b.endDate) return 1
  return (b.endDate ?? b.startDate).localeCompare(a.endDate ?? a.startDate)
})

export function formatProjectPeriod(project: Pick<Project, 'startDate' | 'endDate'>) {
  const start = project.startDate.replace('-', '.')
  if (project.endDate === project.startDate) return start
  const end = project.endDate?.replace('-', '.') ?? '현재'
  return `${start} ~ ${end}`
}
