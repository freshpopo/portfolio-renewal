import { projects, type Project } from './projects'
import { workRoles } from './workRoles'

type CareerProject = Pick<Project, 'id' | 'title' | 'startDate' | 'endDate' | 'primaryRoles' | 'workParts' | 'technologies'> &
  Partial<Pick<Project, 'subtitle' | 'client' | 'responsibilities'>>

interface CareerCompany {
  id: string
  name: string
  period?: string
  position: string
  overview?: string
  projectIds: readonly string[]
  hideClientFor?: readonly string[]
}

export const careerCompanies: readonly CareerCompany[] = [
  {
    id: 'ourcom',
    name: '아워콤',
    position: '디자인 · 웹퍼블리싱',
    overview: 'SK하이닉스 PMS UI 구현 및 사내 프로젝트 소개 콘텐츠 디자인, KT&G 글로벌 영업·감사 사이트 UI/UX 개선 및 스마트오더 디자인과 웹퍼블리싱.',
    projectIds: ['skhynix-resource', 'skhynix-pms-future', 'ktg-global-audit', 'ktg-smart-order'],
  },
  {
    id: 'lk-samyang',
    name: 'LK삼양',
    position: '디자인 · 웹퍼블리싱',
    projectIds: ['samyang-symon'],
  },
  {
    id: 'wisenut',
    name: '와이즈넛',
    position: '웹퍼블리싱',
    projectIds: ['nh-chatbot'],
  },
  {
    id: 'pli',
    name: '주식회사 플리',
    period: '2024.02 ~ 2024.04',
    position: '과장 · 웹퍼블리셔',
    overview: '인쿠르트 설문조사 웹퍼블리싱 담당.',
    projectIds: ['incruit-survey'],
  },
  {
    id: 'wincube',
    name: '윈큐브마케팅',
    position: '기획 · 디자인 · 웹퍼블리싱',
    projectIds: ['toasty'],
  },
  {
    id: 'ropi',
    name: '로피물산',
    position: '디자인 · 웹퍼블리싱',
    projectIds: ['ropi-erp'],
  },
  {
    id: 'kaura',
    name: '카우라',
    position: '웹퍼블리싱',
    projectIds: ['loona-photobook'],
  },
  {
    id: 'futureschole',
    name: '퓨쳐스콜레',
    position: '웹퍼블리싱',
    projectIds: ['liveclass-template'],
  },
  {
    id: 'purplewix',
    name: '퍼플윅스',
    position: '웹퍼블리싱',
    projectIds: ['kisline'],
  },
  {
    id: 'twolinecode',
    name: '투라인코드',
    period: '2020.03 ~ 2021.11',
    position: '선임연구원 · 웹퍼블리셔',
    overview: 'SK C&C, SK하이닉스, 현대자동차 등 다수 프로젝트의 웹 화면 퍼블리싱 담당.',
    projectIds: ['jdp', 'accuinsight-plus', 'ivia', 'lfcp', 'multiverse-site', 'hyundai-robotics', 'daapi', 'ontology', 'dots'],
  },
  {
    id: 'weversebrain',
    name: '위버스브레인',
    period: '2019.08 ~ 2020.02',
    position: '주임연구원 · 웹퍼블리셔',
    overview: '스피킹맥스 유지보수 웹퍼블리싱 담당.',
    projectIds: ['speakingmax'],
  },
  {
    id: 'mediagram',
    name: '토탈미디어그램',
    period: '2017.02 ~ 2019.03',
    position: '사원 · 기획 · 디자인 · 웹퍼블리싱',
    overview: '웹사이트 및 쇼핑몰, 앱의 기획과 디자인, 웹퍼블리싱을 담당. ERP 프로젝트는 사용자 리서치부터 화면기획, 디자인, 퍼블리싱 및 문서 작성까지 담당.',
    projectIds: ['taeyangdang-gmes', 'marketingcraft-ai', 'cancer-insurance', 'dream-plan', 'gajah-tour', 'eaton-design'],
    hideClientFor: ['gajah-tour'],
  },
  {
    id: 'viasia',
    name: '비아시아그룹',
    period: '2015.11 ~ 2016.11',
    position: '사원 · 기획 · 디자인 · 웹퍼블리싱',
    overview: 'YASSGO 서비스 홍보사이트 기획, 디자인, 퍼블리싱 및 앱 디자인. USIM 패키지와 이메일, 홍보 콘텐츠 디자인 작업.',
    projectIds: ['yassgo'],
    hideClientFor: ['yassgo'],
  },
]

// Projects without a published Works detail currently use these brief records.
// When adding a Works detail, use the same ID in projects.ts and remove its brief record.
const briefProjects: readonly Omit<CareerProject, 'workParts'>[] = [
  { id: 'skhynix-pms-future', title: 'PMS 미래기술 기능 추가', client: 'SK하이닉스', startDate: '2025-08', endDate: '2026-01', primaryRoles: ['publishing'], technologies: ['React', 'Sass'] },
  { id: 'ktg-global-audit', title: 'KT&G 글로벌 영업, 감사 사이트 UI/UX 개선', client: 'KT&G', startDate: '2025-03', endDate: '2025-07', primaryRoles: ['design', 'publishing'], technologies: ['React', 'Sass'] },
  { id: 'ktg-smart-order', title: 'KT&G 스마트오더', client: 'KT&G', startDate: '2024-10', endDate: '2024-12', primaryRoles: ['design', 'publishing'], technologies: ['React', 'Sass'] },
  { id: 'samyang-symon', title: 'SYMON', startDate: '2024-12', endDate: '2025-02', primaryRoles: ['design', 'publishing'], technologies: ['Vue3', 'Sass'] },
  { id: 'nh-chatbot', title: '농협챗봇 개선', client: 'NH농협', startDate: '2024-06', endDate: '2024-08', primaryRoles: ['publishing'], technologies: ['HTML5', 'CSS3', 'jQuery'] },
  { id: 'incruit-survey', title: '인쿠르트 설문조사', client: '인쿠르트', startDate: '2024-02', endDate: '2024-04', primaryRoles: ['publishing'], technologies: ['Vue3', 'CSS3'] },
  { id: 'toasty', title: 'Toasty', startDate: '2023-03', endDate: '2023-08', primaryRoles: ['plan', 'design', 'publishing'], technologies: ['HTML5', 'CSS3', 'Bootstrap', 'JSP'] },
  { id: 'ropi-erp', title: '로피물산 ERP', startDate: '2023-01', endDate: '2023-01', primaryRoles: ['design', 'publishing'], technologies: ['Vue2', 'CSS3'] },
  { id: 'loona-photobook', title: '이달의소녀 포토북 메이킹', startDate: '2022-10', endDate: '2022-12', primaryRoles: ['publishing'], technologies: ['React', 'Tailwind', 'CSS3'] },
  { id: 'liveclass-template', title: '라이브클래스 템플릿', startDate: '2022-05', endDate: '2022-09', primaryRoles: ['publishing'], technologies: ['Vue.js', 'Nuxt', 'Bootstrap', 'CSS3'] },
  { id: 'kisline', title: 'KISLINE', client: 'NICE평가정보', startDate: '2021-11', endDate: '2022-04', primaryRoles: ['publishing'], technologies: ['Vue.js', 'Vuetify', 'CSS3'] },
  { id: 'jdp', title: 'JDP', client: 'SK C&C', startDate: '2021-02', endDate: '2021-11', primaryRoles: ['publishing'], technologies: ['Vue.js', 'CSS3'] },
  { id: 'accuinsight-plus', title: 'Accuinsight+', client: 'SK C&C', startDate: '2020-03', endDate: '2021-07', primaryRoles: ['publishing'], technologies: ['Angular', 'Vue.js', 'CSS3', 'WordPress'] },
  { id: 'ivia', title: 'IVIA', client: 'SK하이닉스', startDate: '2020-05', endDate: '2021-04', primaryRoles: ['publishing'], technologies: ['React', 'CSS3', 'PrimeReact'] },
  { id: 'lfcp', title: 'LFCP', client: '현대자동차', startDate: '2020-11', endDate: '2021-01', primaryRoles: ['publishing'], technologies: ['Angular', 'CSS3'] },
  { id: 'multiverse-site', title: 'Multiverse site', client: 'SK C&C', startDate: '2020-10', endDate: '2020-10', primaryRoles: ['publishing'], technologies: ['HTML5', 'CSS3', 'Lotti'] },
  { id: 'hyundai-robotics', title: 'Hyundai Robotics', client: '현대', startDate: '2020-03', endDate: '2020-10', primaryRoles: ['publishing'], technologies: ['Vue.js', 'Vuetify', 'CSS3'] },
  { id: 'daapi', title: 'Daapi', client: 'SK C&C', startDate: '2020-07', endDate: '2020-09', primaryRoles: ['publishing'], technologies: ['Vue.js', 'Vuetify', 'CSS3'] },
  { id: 'ontology', title: 'Ontology', client: 'SK C&C', startDate: '2020-05', endDate: '2020-07', primaryRoles: ['publishing'], technologies: ['Vue.js', 'Vuetify', 'CSS3'] },
  { id: 'dots', title: 'Dots', client: 'SK C&C', startDate: '2020-03', endDate: '2020-05', primaryRoles: ['publishing'], technologies: ['Vue.js', 'Vuetify', 'CSS3'] },
  { id: 'speakingmax', title: '스피킹맥스 유지보수', startDate: '2019-08', endDate: '2020-02', primaryRoles: ['publishing'], technologies: ['HTML5', 'CSS3'] },
]

const workProjectsById = new Map(projects.map(project => [project.id, project]))
const briefProjectsById = new Map(briefProjects.map(project => [project.id, project]))

export function getCareerProjects(company: CareerCompany): { project: CareerProject; hasWorkDetail: boolean }[] {
  return company.projectIds.map(id => {
    const work = workProjectsById.get(id)
    if (work) return { project: work, hasWorkDetail: true }

    const brief = briefProjectsById.get(id)
    if (!brief) throw new Error(`Career project not found: ${id}`)

    const project: CareerProject = {
      ...brief,
      workParts: brief.primaryRoles.map(role => ({ role, label: workRoles[role].label })),
    }
    return { project, hasWorkDetail: false }
  })
}

export type { CareerProject }
