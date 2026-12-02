'use client';

import { useEffect, useState } from 'react';

/**
 * 마운트 여부 조회
 *
 * @description
 * 서버 렌더링 결과에 현재 일시가 들어가면 재검증할 때마다 출력이 달라져 ISR 쓰기가 발생합니다.
 * 서버 렌더링과 첫 렌더링에서는 false를, 마운트한 뒤에는 true를 반환해 현재 일시를 사용하는 렌더링을 마운트 이후로 미룹니다.
 */
export const useIsMounted = (): boolean => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return isMounted;
};
