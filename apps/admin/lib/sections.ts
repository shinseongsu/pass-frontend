// Admin areas from 서버구성_아키텍처.md 9장 and the admin API list in
// 02-입구-인증-관리.md 6.3. Nothing here is live data.
export type AdminSection = {
  slug: string;
  label: string;
  summary: string;
  server: string;
  apis: string[];
};

export const sections: AdminSection[] = [
  {
    slug: 'emergency',
    label: '긴급 조치',
    summary: '긴급 정지 켜기·끄기, 모든 전략 멈춤',
    server: 'risk, strategy',
    apis: [
      'GET /admin/v1/kill-switch',
      'POST /admin/v1/kill-switch/on',
      'POST /admin/v1/kill-switch/off',
      'POST /admin/v1/strategies/stop-all',
    ],
  },
  {
    slug: 'limits',
    label: '한도',
    summary: '1회·하루 한도, 손실 한도, 자동 정지 조건 변경',
    server: 'risk',
    apis: ['GET /admin/v1/limits', 'PUT /admin/v1/limits'],
  },
  {
    slug: 'orders',
    label: '주문 운영',
    summary: '결과 불명(UNKNOWN) 주문 목록과 수동 확인 요청, 대사 즉시 실행, 대사 불일치 목록',
    server: 'trade',
    apis: [
      'GET /admin/v1/orders/unknown',
      'POST /admin/v1/orders/{orderId}/recheck',
      'POST /admin/v1/orders/{orderId}/manual-resolve',
      'POST /admin/v1/reconciliations',
      'GET /admin/v1/reconciliations/mismatches',
    ],
  },
  {
    slug: 'brokers',
    label: '증권사 연결',
    summary: 'KIS·키움 연결 상태, 차단기 상태, 수동 차단·재개, 토큰 만료 시각 (토큰 값은 표시하지 않음)',
    server: 'broker-kis, broker-kiwoom',
    apis: [
      'GET /admin/v1/brokers',
      'POST /admin/v1/brokers/{broker}/circuit/open',
      'POST /admin/v1/brokers/{broker}/circuit/close',
    ],
  },
  {
    slug: 'market',
    label: '시세',
    summary: '구독 중인 종목 수, 현재 시세 출처, 시세 지연',
    server: 'market',
    apis: ['GET /admin/v1/market'],
  },
  {
    slug: 'instruments',
    label: '기준 정보',
    summary: '종목·휴장일 다시 불러오기, 마지막 갱신 시각',
    server: 'instrument',
    apis: ['POST /admin/v1/instruments/reload'],
  },
  {
    slug: 'strategies',
    label: '전략',
    summary: '전략별 켜기·끄기, 전략별 한도, 최근 신호',
    server: 'strategy',
    apis: [
      'GET /admin/v1/strategies',
      'POST /admin/v1/strategies/{id}/enable',
      'POST /admin/v1/strategies/{id}/disable',
    ],
  },
  {
    slug: 'messages',
    label: '메시지',
    summary: '처리 실패 메시지(DLQ) 목록과 다시 처리',
    server: '해당 토픽을 구독하는 각 서버',
    apis: ['GET /admin/v1/dlq?topic=', 'POST /admin/v1/dlq/{topic}/{eventId}/retry'],
  },
  {
    slug: 'traces',
    label: '추적',
    summary: '추적 ID나 주문 ID로 서버를 넘나든 전체 기록 조회',
    server: '데이터 플랫폼 (Elasticsearch)',
    apis: ['GET /admin/v1/traces/{traceId}', 'GET /admin/v1/traces?orderId='],
  },
  {
    slug: 'stats',
    label: '통계',
    summary: '데이터 플랫폼 대시보드 바로가기',
    server: 'Grafana',
    apis: ['GET /admin/v1/links'],
  },
  {
    slug: 'audit',
    label: '감사',
    summary: '누가 언제 무엇을 바꿨는지',
    server: 'admin',
    apis: ['GET /admin/v1/audit?from=&to=&action=&target='],
  },
];

export const findSection = (slug: string) => sections.find((item) => item.slug === slug);
