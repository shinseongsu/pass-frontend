import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button, Segmented } from '@pass/ds-native';
import { color, radius, space, typography } from '@pass/tokens';
import { HoldingList } from '../components/holding-list';
import { VirtualSummary } from '../components/virtual-summary';
import { useVirtualHome } from '../hooks/use-virtual-home';

type Market = 'DOMESTIC' | 'OVERSEAS';
const markets = [
  { id: 'DOMESTIC', label: '국내' },
  { id: 'OVERSEAS', label: '미국' },
] as const;
const loginCodes = new Set(['UNAUTHENTICATED', 'TOKEN_EXPIRED', 'LOGIN_REQUIRED']);

/**
 * App home = the user's virtual account (9회차). The securities-company balance and the four investment environments
 * (including live) left the app: it has no live environment. Until app login is added (A5) the server answers
 * "로그인 필요", which the screen says plainly instead of showing numbers.
 * Layout (2026-12-12): grey canvas, the market switch on top, then two white sections — money, then holdings.
 */
export default function HomeScreen() {
  const [market, setMarket] = useState<Market>('DOMESTIC');
  const [version, setVersion] = useState(0);
  const { overview, balance, closes, error } = useVirtualHome(market, version);
  const needsLogin = error && loginCodes.has(error.code);
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.page}>
      <Segmented<Market> label="시장" items={markets} value={market} onChange={setMarket} />
      {error && (
        <View style={styles.notice}>
          <Text style={styles.noticeText}>
            {needsLogin ? '로그인이 필요해요 · 앱 로그인은 곧 붙여요' : '계좌 정보를 불러오지 못했어요'}
          </Text>
          {!needsLogin && (
            <Button variant="secondary" size="small" onPress={() => setVersion((n) => n + 1)}>
              다시 시도
            </Button>
          )}
        </View>
      )}
      <View style={styles.section}>
        <VirtualSummary balance={balance} terms={overview?.terms ?? null} closes={closes} market={market} />
      </View>
      <View style={styles.section}>
        <HoldingList balance={balance} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: color.canvas },
  page: { padding: space.medium, paddingBottom: space.xxlarge, gap: 12 },
  notice: {
    gap: 12,
    padding: space.medium,
    borderRadius: radius.card,
    backgroundColor: color.warningSoft,
  },
  noticeText: { color: color.warning, fontSize: typography.size.body, fontWeight: typography.weight.medium },
  section: {
    paddingHorizontal: 20,
    paddingVertical: space.large,
    borderRadius: radius.sheet,
    backgroundColor: color.surface,
  },
});
