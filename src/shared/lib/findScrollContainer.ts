/**
 * 요소를 스크롤하는 가장 가까운 상위 요소를 찾는 함수
 *
 * @description
 * 내용이 넘치는 요소를 우선하고, 넘치는 요소가 없는 경우 스크롤 속성을 지정한 가장 가까운 요소를 반환합니다.
 */
export const findScrollContainer = (element: HTMLElement): HTMLElement | null => {
  let fallbackElement: HTMLElement | null = null;
  let parentElement = element.parentElement;

  while (parentElement) {
    const { overflowY } = getComputedStyle(parentElement);

    if (overflowY === 'auto' || overflowY === 'scroll') {
      if (parentElement.scrollHeight > parentElement.clientHeight) {
        return parentElement;
      }

      fallbackElement ??= parentElement;
    }

    parentElement = parentElement.parentElement;
  }

  return fallbackElement;
};
