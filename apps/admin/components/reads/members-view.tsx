'use client';
import { useSearchParams } from 'next/navigation';
import { MemberDetail } from './member-detail';
import { MemberSearch } from './member-search';
import { OrdersBrowser } from './orders-browser';
import { ReasonBar } from './reason-bar';

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

/** 회원 (02 6.3.1): the reason on top, then the search, or one member when the address names it (`/members?id=`). */
export function MembersView() {
  const id = useSearchParams().get('id');
  return (
    <>
      <ReasonBar />
      {id && uuid.test(id) ? <MemberDetail key={id} userId={id} /> : <MemberSearch />}
    </>
  );
}

/** 주문 조회: the reason, then every member's orders. */
export function OrderLookupView() {
  return (
    <>
      <ReasonBar />
      <OrdersBrowser />
    </>
  );
}
