// Paper trading comes first: it is the default and the safe choice.
export const environments = [
  {
    id: 'kr-demo',
    label: '국내 모의투자',
    shortLabel: '국내 모의투자',
    market: 'KR',
    live: false,
    currency: 'KRW',
  },
  {
    id: 'us-demo',
    label: '미국 모의투자',
    shortLabel: '미국 모의투자',
    market: 'US',
    live: false,
    currency: 'USD',
  },
  {
    id: 'kr-live',
    label: '국내 실투자',
    shortLabel: '국내 실투자',
    market: 'KR',
    live: true,
    currency: 'KRW',
  },
  {
    id: 'us-live',
    label: '미국 실투자',
    shortLabel: '미국 실투자',
    market: 'US',
    live: true,
    currency: 'USD',
  },
] as const;
export type EnvironmentId = (typeof environments)[number]['id'];
export type Environment = (typeof environments)[number];
export function getEnvironment(value: unknown): Environment | undefined {
  return environments.find((item) => item.id === value);
}
