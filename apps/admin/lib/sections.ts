// Admin areas (서버구성_아키텍처.md 9장, 02-입구-인증-관리.md 6.3). `wait` = not connected yet, with the reason shown on
// the page; every other area reads and acts on the real /admin/v1 API (12단계).
export type AdminSection = {
  slug: string;
  label: string;
  summary: string;
  server: string;
  wait?: { reason: string; apis: string[] };
};

export const sections: AdminSection[] = [
  {
    slug: 'members',
    label: '회원',
    summary: '회원 찾기, 상세와 가상계좌·주문·원장. 조회 사유와 함께 모든 조회가 감사 기록에 남아요',
    server: 'auth, account, trade, broker-virtual',
  },
  {
    slug: 'order-lookup',
    label: '주문 조회',
    summary: '모든 회원의 주문을 회원·계좌·종목·상태·기간으로 찾고 상태 변화와 체결 보기',
    server: 'trade',
  },
  { slug: 'emergency', label: '긴급 조치', summary: '모든 새 주문 멈추기와 다시 받기', server: 'risk' },
  { slug: 'limits', label: '한도', summary: '시장별 기본값, 운영자가 덮어쓴 한도와 바꾸기', server: 'risk' },
  {
    slug: 'orders',
    label: '주문 운영',
    summary: '결과를 모르는 주문 다시 묻기, 원장 대사로 멈춘 계좌 풀기',
    server: 'trade, broker-virtual',
  },
  {
    slug: 'brokers',
    label: '증권사 연결',
    summary: '증권사·거래소 연결 상태와 KIS 모의계좌 잔고',
    server: 'broker-*',
  },
  { slug: 'market', label: '시세', summary: '사용자 화면에 보이는 시세 상태와 연결별 상태', server: 'market' },
  { slug: 'instruments', label: '기준 정보', summary: '장 시작 전 준비를 지금 실행', server: 'instrument' },
  {
    slug: 'strategies',
    label: '전략',
    summary: '사용자 전략 목록과 끄기, 최근 판단. 모두 멈추기는 긴급 조치의 전략 범위',
    server: 'strategy',
  },
  {
    slug: 'rights',
    label: '배당·분할',
    summary: 'DART·EDGAR에서 모은 배당·분할 일정, 확인하고 반영하기와 보류',
    server: 'corporate-action',
  },
  {
    slug: 'insight',
    label: '공시',
    summary: 'DART·EDGAR 공시 수집 상태, 지금 수집, 검색 다시 만들기',
    server: 'insight',
  },
  {
    slug: 'messages',
    label: '메시지',
    summary: '처리하지 못한 메시지(DLQ) 목록과 다시 처리',
    server: '해당 토픽을 받는 각 서버',
    wait: {
      reason: '각 서버의 메시지 관리 API가 아직 없어요',
      apis: ['GET /admin/v1/dlq?topic=', 'POST /admin/v1/dlq/replay'],
    },
  },
  {
    slug: 'traces',
    label: '추적',
    summary: '추적 ID나 주문 ID로 gateway부터 증권사 서버까지 모든 서버 로그 찾기',
    server: 'ClickStack (HyperDX)',
  },
  { slug: 'stats', label: '통계', summary: 'Grafana·HyperDX·Flink·Jaeger·Temporal·Trino 바로가기', server: 'admin' },
  { slug: 'audit', label: '감사', summary: '누가 언제 무엇을 했는지, 고칠 수 없는 기록', server: 'admin' },
];

export const findSection = (slug: string) => sections.find((item) => item.slug === slug);
