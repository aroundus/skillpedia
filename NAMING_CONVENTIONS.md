# 네이밍 컨벤션

1. [컴포넌트](#컴포넌트)
   1. [컴포넌트 이름](#컴포넌트-이름)
   2. [컴포넌트 그룹 이름](#컴포넌트-그룹-이름)
   3. [컴포넌트 파일 \& 폴더](#컴포넌트-파일--폴더)
   4. [컴포넌트 스타일 파일](#컴포넌트-스타일-파일)
   5. [컴포넌트 스타일 클래스 이름](#컴포넌트-스타일-클래스-이름)
   6. [컴포넌트 스타일 수식 클래스 이름](#컴포넌트-스타일-수식-클래스-이름)
   7. [컴포넌트 스타일 클래스 중첩](#컴포넌트-스타일-클래스-중첩)
   8. [컴포넌트 테스트 파일](#컴포넌트-테스트-파일)
   9. [컴포넌트 스토리 파일](#컴포넌트-스토리-파일)
2. [타입 \& 인터페이스](#타입--인터페이스)
   1. [Props 인터페이스](#props-인터페이스)
   2. [유니온 타입](#유니온-타입)
   3. [타입 (Type Alias)](#타입-type-alias)
3. [변수 \& 상수](#변수--상수)
   1. [전역 상수](#전역-상수)
   2. [Enum 형태 객체](#enum-형태-객체)
   3. [로컬 변수](#로컬-변수)
   4. [값의 성격 접미사](#값의-성격-접미사)
   5. [시간 단위 접미사](#시간-단위-접미사)
   6. [Boolean 변수](#boolean-변수)
4. [함수 \& 메서드](#함수--메서드)
   1. [함수 이름](#함수-이름)
   2. [이벤트 핸들러](#이벤트-핸들러)
   3. [콜백 Props](#콜백-props)
   4. [유틸리티 함수](#유틸리티-함수)
   5. [유틸리티 함수 파일](#유틸리티-함수-파일)
   6. [유틸리티 함수 테스트 파일](#유틸리티-함수-테스트-파일)
5. [import/export](#importexport)
   1. [이름 있는 export(Named Export)](#이름-있는-exportnamed-export)
   2. [배럴(Barrel) 파일 규칙](#배럴barrel-파일-규칙)
   3. [import 순서](#import-순서)
   4. [타입 전용 import](#타입-전용-import)
6. [정적 파일](#정적-파일)
   1. [이미지 파일](#이미지-파일)
7. [요약](#요약)

## 컴포넌트

### 컴포넌트 이름

PascalCase 표기법을 사용합니다.

```typescript
// ✅ 올바른 예
export const Button = () => {};
export const ConfirmDialog = () => {};
export const DatePicker = () => {};

// ❌ 잘못된 예
export const button = () => {};
export const confirm_dialog = () => {};
export const datePicker = () => {};
```

컴포넌트 이름은 마지막에 UI 요소 이름을 붙이고, UI 요소 이름은 축약어 대신 전체 단어로 작성합니다.

- UI 요소 이름만으로 내용을 알 수 없는 경우 앞에 대상을 붙입니다. (예: `ProfileSection`)
- 같은 영역에 하나뿐인 UI 요소는 UI 요소 이름만으로 작성합니다. (예: `Header`, `Menu`)
- 메뉴 항목 목록은 `Menu`로 작성하고, 메뉴 항목 데이터는 `MenuItem`으로 작성합니다.

```typescript
// ✅ 올바른 예
export const Menu = () => {};
export const NavigationBar = () => {};
export const ProfileSection = () => {};

// ❌ 잘못된 예
export const Nav = () => {}; // 축약어 → Navigation
export const Navbar = () => {}; // 축약어 → NavigationBar
export const Profile = () => {}; // UI 요소 이름 없음 → ProfileSection
```

UI 요소 이름이 시맨틱 태그와 일치하면 최상위 요소(`styles.container`)도 같은 태그로 작성합니다. 시맨틱 태그와 일치하지 않으면 `div`로 작성합니다.

- `-Menu`는 `menu` 태그 대신 `ul`로 작성합니다. `menu` 태그는 명령 버튼 목록을 뜻하므로, 링크 목록인 메뉴는 `ul`과 `li`로 작성하고 바깥 요소를 `nav`로 감쌉니다.

| **UI 요소 이름** | **최상위 요소** | **예**           |
| ---------------- | --------------- | ---------------- |
| `-Header`        | `header`        | `Header`         |
| `-Footer`        | `footer`        | `Footer`         |
| `-Sidebar`       | `aside`         | `Sidebar`        |
| `-Navigation`    | `nav`           | `Navigation`     |
| `-Menu`          | `ul`            | `Menu`           |
| `-Section`       | `section`       | `ProfileSection` |
| `-Article`       | `article`       | `NoticeArticle`  |

```tsx
// ✅ 올바른 예
export const ProfileSection = () => {
  return <section className={styles.container}>...</section>;
};

// ❌ 잘못된 예
export const ProfileSection = () => {
  return <div className={styles.container}>...</div>; // div → section
};
```

```tsx
// ✅ 올바른 예
export const Sidebar = () => {
  return (
    <aside className={styles.container}>
      <nav className={styles.content}>
        <Menu />
      </nav>
    </aside>
  );
};

export const Menu = () => {
  return <ul className={styles.container}>...</ul>;
};

// ❌ 잘못된 예
export const Menu = () => {
  return <nav className={styles.container}>...</nav>; // nav → ul, nav는 바깥 요소에 작성
};
```

### 컴포넌트 그룹 이름

동일한 컴포넌트를 하나로 묶어 공통 스타일·동작·접근성을 부여하는 래퍼는 컴포넌트 이름에 `-Group` 접미사를 붙이고, children의 순서와 상태를 관리하는 컨테이너는 복수형 접미사를 붙입니다. (예: Steps, Tabs)

```typescript
// ✅ 올바른 예
export const ButtonGroup = () => {};
export const CheckboxGroup = () => {};
export const InputGroup = () => {};
export const RadioGroup = () => {};

// ✅ 올바른 예 - 복수형 접미사
export const Breadcrumbs = () => {};
export const Steps = () => {};
export const Tabs = () => {};

// ❌ 잘못된 예
export const Buttons = () => {}; // Buttons → ButtonGroup
export const Inputs = () => {}; // Inputs → InputGroup
export const StepGroup = () => {}; // StepGroup → Steps
export const TabGroup = () => {}; // TabGroup → Tabs
```

### 컴포넌트 파일 & 폴더

`ui` 세그먼트와 `src/shared/ui`의 컴포넌트 폴더는 PascalCase로 작성하고, 폴더 안에 폴더 이름과 같은 `ComponentName.tsx` 파일을 둡니다.

```text
✅ 올바른 구조
Button/
├── Button.tsx
├── Button.module.scss
├── Button.test.tsx
└── index.ts

❌ 잘못된 구조
button/
└── button.tsx

dialog/
└── confirmDialog.tsx
```

### 컴포넌트 스타일 파일

스타일 파일은 `module` 키워드를 포함한 `ComponentName.module.scss` 형식으로 작성합니다.

```text
✅ 올바른 예
Button.module.scss
ConfirmDialog.module.scss

❌ 잘못된 예
button.scss
button.module.css
Button.scss (module 키워드 필수)
```

### 컴포넌트 스타일 클래스 이름

클래스 이름은 camelCase로 작성하고, 최상위 요소는 `container`, 그 안에서 한 번 래핑하는 요소는 `inner` 클래스 이름을 사용합니다.

- 영역을 나누는 요소는 맥락과 관계없이 위치 이름을 사용합니다. (예: `header`, `content`, `footer` / `left`, `center`, `right` / `top`, `middle`, `bottom`)
- 같은 요소 여러 개를 감싸는 요소는 [컴포넌트 그룹 이름](#컴포넌트-그룹-이름)과 같이 `-Group` 접미사를 붙입니다.
- 서로 다른 요소를 감싸는 요소는 `-Group` 접미사를 붙이지 않고, 감싼 요소들이 함께 나타내는 역할이나 상태 이름을 사용합니다. (예: 실패 문구와 다시 불러오기 버튼을 감싸는 요소 → `.error`)
- 하위 요소의 순서와 상태를 관리하는 요소만 복수형을 사용합니다. (예: `.tabs`, `.steps`)

<!-- prettier-ignore -->
```scss
// ✅ 올바른 예
.actionGroup {} // 버튼 여러 개를 감쌉니다.
.fieldGroup {} // 필드 여러 개를 감쌉니다.
.error {} // 실패 문구와 다시 불러오기 버튼을 감쌉니다.
.tabs {}

// ❌ 잘못된 예
.actions {} // actions → actionGroup
.fields {} // fields → fieldGroup
.errorGroup {} // 서로 다른 요소를 감싸므로 errorGroup → error
.tabGroup {} // tabGroup → tabs
```

```tsx
// ✅ 올바른 예
// Example.tsx
import styles from './Example.module.scss';

export const Example = () => {
  return (
    <div className={styles.container}>
      <div className={styles.header}>머리</div>
      <div className={styles.content}>본문</div>
      <div className={styles.footer}>바닥</div>
    </div>
  );
};

// HorizontalExample.tsx
import styles from './HorizontalExample.module.scss';

export const HorizontalExample = () => {
  return (
    <div className={styles.container}>
      <div className={styles.left}>왼쪽 영역</div>
      <div className={styles.right}>오른쪽 영역</div>
    </div>
  );
};

// VerticalExample.tsx
import styles from './VerticalExample.module.scss';

// 본문 요소를 수직으로 나눠야 하는 경우입니다.
export const VerticalExample = () => {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.top}>상단 영역</div>
        <div className={styles.middle}>중앙 영역</div>
        <div className={styles.bottom}>하단 영역</div>
      </div>
    </div>
  );
};
```

### 컴포넌트 스타일 수식 클래스 이름

prop 값에 따라 적용하는 수식 클래스는 `<속성><값>` 형태의 camelCase로 작성하고, 컴포넌트에서 조건부 `classNames`로 적용합니다.

- 값 이름이 겹치는 속성은 속성 이름으로 구분합니다. (예: `justifyCenter`, `alignItemsCenter`)
- 조건부 `classNames` 항목과 수식 클래스는 알파벳순으로 정렬하되, 크기처럼 순서가 있는 값은 작은 값부터 정렬합니다. (예: `sizeSmall`, `sizeMedium`, `sizeLarge`)
- `styles[size]`처럼 prop 값으로 클래스를 바로 찾거나, 값 맵 상수와 `style` 속성으로 스타일을 적용하지 않습니다.

```scss
// ✅ 올바른 예
.container {
  &.sizeMedium {
    height: 40px;
  }

  &.sizeLarge {
    height: 48px;
  }

  &.variantContained {
    background: var(--bgColor-accent-emphasis);
  }
}

// ❌ 잘못된 예
.container {
  &.lg {
    height: 48px;
  } // 어떤 속성인지 드러나지 않음

  &.contained {
    background: var(--bgColor-accent-emphasis);
  } // 어떤 prop의 값인지 드러나지 않음
}
```

```tsx
// ✅ 올바른 예
<button
  className={classNames(styles.container, {
    [styles.sizeMedium]: size === 'medium',
    [styles.sizeLarge]: size === 'large',
    [styles.variantContained]: variant === 'contained',
  })}
/>

// ❌ 잘못된 예
<button className={classNames(styles.container, styles[size], styles[variant])} />
```

### 컴포넌트 스타일 클래스 중첩

스타일 클래스는 `ComponentName.tsx`와 동일한 계층 구조로 중첩하고, 최상위 요소는 `.container` 클래스 이름을 사용합니다.

- 클래스가 없는 중간 요소는 생략합니다.
- 같은 요소에 함께 적용하는 클래스와 상태 선택자는 `&`로 연결합니다.
- 비즈니스 이름을 포함한 클래스 이름을 사용하지 않습니다. (예: `.userCard` → `.card`)
- 최상위 블록은 `.container` 하나만 둡니다. 포털로 `.container` 밖에 렌더링하는 요소만 별도 최상위 블록으로 작성합니다. (예: Select의 `.positioner`)
- 기존 파일에 `.container` 밖의 최상위 클래스가 있어도 선례로 삼지 않습니다. 수정하는 파일은 TSX와 대조해 중첩 구조로 정리합니다.
- Stylelint는 중첩 구조를 검사하지 않습니다. Stylelint 통과와 별개로 클래스 계층이 TSX와 같은지 확인합니다.

```scss
// container > ul.list > li > div.card

// ✅ 올바른 예
.container {
  .list {
    .card {
      // li는 클래스가 없어 생략합니다.
    }
  }
}

// ❌ 잘못된 예
.container {
  .list {
  }

  .card {
  } // .list 자식인데 같은 레벨에 작성
}
```

```scss
// div.container > label.label, span.status

// ✅ 올바른 예
.container {
  .label {
  }

  .status {
  }
}

// ❌ 잘못된 예
.container {
}

.label {
} // .container 자식인데 최상위 블록에 작성

.status {
} // .container 자식인데 최상위 블록에 작성
```

```scss
// button.container.variantContained[data-disabled]

// ✅ 올바른 예
.container {
  &.variantContained {
  }

  &[data-disabled] {
  }
}

// ❌ 잘못된 예
.container {
}

.variantContained {
} // .container와 같은 요소인데 별도 블록에 작성
```

### 컴포넌트 테스트 파일

컴포넌트 테스트 파일은 `ComponentName.test.tsx` 형식으로 작성합니다.

```text
✅ 올바른 예
Button.test.tsx
ConfirmDialog.test.tsx

❌ 잘못된 예
Button.spec.tsx
button.test.tsx
test-button.tsx
```

### 컴포넌트 스토리 파일

Storybook 스토리 파일은 `ComponentName.stories.tsx` 형식으로 작성합니다.

```text
✅ 올바른 예
Button.stories.tsx
ConfirmDialog.stories.tsx

❌ 잘못된 예
Button.story.tsx
button.stories.tsx
```

## 타입 & 인터페이스

### Props 인터페이스

Props 인터페이스는 컴포넌트 이름에 `-Props` 접미사를 붙여 `interface`로 정의합니다.

- `type`은 `interface`로 정의할 수 없는 경우에 사용합니다. (예: 유니온 타입, 인터섹션 타입)
- 속성은 알파벳 순서로 정렬합니다.

```typescript
// ✅ 올바른 예
export interface ButtonProps {
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  size?: ButtonSize;
  variant?: ButtonVariant;
}

export interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
}

// ❌ 잘못된 예
interface Props {}
interface IButton {}
interface buttonProps {}
type ButtonProps = { variant?: string }; // interface로 정의 가능한 경우
```

### 유니온 타입

enum 대신 리터럴 타입으로 정의한 **유니온 타입**을 사용하고, 이름은 PascalCase로 작성합니다.

```typescript
// ✅ 올바른 예
export type ButtonVariant = 'contained' | 'outlined';
export type ButtonSize = 'small' | 'medium' | 'large';

const BUTTON_VARIANTS = ['contained', 'outlined'] as const;
export type ButtonVariant = (typeof BUTTON_VARIANTS)[number];

// ❌ 잘못된 예
export enum ButtonVariant {
  contained = 'contained',
  outlined = 'outlined',
}

export enum buttonVariant {} // camelCase 표기법
export enum BUTTON_VARIANT {} // SCREAMING_CASE 표기법
export type ButtonVariant = {
  // 동일한 키/값 반복
  CONTAINED: 'contained';
  OUTLINED: 'outlined';
};
```

### 타입 (Type Alias)

PascalCase 표기법을 사용합니다.

```typescript
// ✅ 올바른 예
export type ButtonClickHandler = React.MouseEventHandler<HTMLButtonElement>;
export type DialogSize = 'small' | 'medium' | 'large';
export type ApiResponse<T> = {
  data: T;
  message: string;
  success: boolean;
};

// ❌ 잘못된 예
export type buttonClickHandler = () => void;
export type DIALOG_SIZE = 'small' | 'medium' | 'large';
```

## 변수 & 상수

### 전역 상수

SCREAMING_CASE 표기법을 사용합니다.

```typescript
// ✅ 올바른 예
export const BASE_URL = 'https://api.github.com';
export const MAX_RETRY_COUNT = 3;
export const PAGE_SIZE = 20;

// ❌ 잘못된 예
export const baseUrl = 'https://api.github.com';
export const PageSize = 20;
```

### Enum 형태 객체

Enum 형태 객체는 SCREAMING_CASE로 작성하고 `as const`로 선언합니다.

```typescript
// ✅ 올바른 예
export const ENVIRONMENT = {
  DEV: 'dev',
  LOCAL: 'local',
  PROD: 'prod',
} as const;
```

### 로컬 변수

camelCase 표기법을 사용합니다. 한 곳에서만 사용하는 지역 변수는 정의하지 않고 사용 지점에 인라인으로 작성합니다.

```typescript
// ✅ 올바른 예
const isActive = true;
const users = [];
const totalCount = 100;
const userName = 'admin';

// ❌ 잘못된 예
const is_active = true;
const TOTAL_COUNT = 100;
const UserName = 'admin';
```

### 값의 성격 접미사

변수 이름의 마지막 단어는 값의 성격을 나타내는 단어로 작성합니다. (예: `Count`, `Sha`, `Url`, `Ids`, `DateTime`, `Rate`)

- 대상만 적힌 이름을 사용하지 않습니다. (예: `mergeBase`, `pullRequest`)
- 값의 성격 대신 앞에 대상 단어를 덧붙이지 않습니다. (예: `pullRequestMergeBase`)
- 개수는 `-Count`, 비율은 `-Rate`·`-Percentage`, 문자열 일시는 `-DateTime`, 정수 밀리초는 `-Timestamp`를 사용합니다.
- 상한은 컴포넌트 속성인 경우 `<대상>LimitCount`, 내부 상수인 경우 `max<대상>Count`를 사용하고, 대상 없는 `maxCount`는 사용하지 않습니다. (예: `selectionLimitCount`, `maxItemCount`)
- 애니메이션의 0~1 진행 값은 `progress`로 작성하고 JSDoc에 범위를 작성합니다.
- 끝 단어가 `WIDTH`·`HEIGHT`·`MARGIN`·`GAP`·`OFFSET`처럼 길이 값인 경우 `_PX`를 붙이지 않습니다. (예: `SCROLL_EDGE_MARGIN`)

```typescript
// ✅ 올바른 예
const mergeBaseCommitSha = '0eb8108';
const pullRequestNumber = 12;
const totalCount = 100;

// ❌ 잘못된 예
const mergeBase = '0eb8108'; // 커밋 SHA인지 브랜치 이름인지 알 수 없음 → mergeBaseCommitSha
const pullRequest = 12; // 번호인지 객체인지 알 수 없음 → pullRequestNumber
const total = 100; // 개수인지 금액인지 알 수 없음 → totalCount
```

### 시간 단위 접미사

시간 값은 이름 끝에 단위를 붙입니다. 밀리초만 줄여 `_MS`·`-Ms`를 사용하고, 초·분·시간·일은 `_SECONDS`·`_MINUTES`·`_HOURS`·`_DAYS`처럼 풀어서 작성합니다.

```typescript
// ✅ 올바른 예
const LOGIN_CHECK_WAIT_MS = 3000;
const REVALIDATE_SECONDS = 3600;
const holdMs = 1500;

// ❌ 잘못된 예
const LOGIN_CHECK_WAIT_MILLISECONDS = 3000; // → LOGIN_CHECK_WAIT_MS
const REVALIDATE_SEC = 3600; // → REVALIDATE_SECONDS
const SESSION_REFRESH_INTERVAL = 600000; // 단위를 알 수 없음 → SESSION_REFRESH_INTERVAL_MS
```

### Boolean 변수

Boolean 변수는 `is-`, `has-`, `should-`, `can-` 접두사를 사용합니다.

- 접두사 없이 형용사만 사용하지 않습니다.
- 대상이 무엇을 포함하는지 판정하는 경우 3인칭 단수 동사 접두사를 허용합니다. (예: `containsKeyword`)
- 호출하는 쪽이 포함 여부를 지정하는 옵션 플래그는 동사 원형과 대상으로 작성합니다. (예: `includeTemporary`)
- 표준 HTML 속성과 이름이 같은 prop은 접두사 없이 표준 이름을 사용합니다. (예: `checked`, `disabled`)
- 가능한 경우 긍정적인 이름을 사용합니다. 이름에 `Not`, `Un-`, `In-` 같은 부정 표현을 넣지 않습니다. (예: `isInvalid` 대신 `isValid`)
- 조건식은 `!==`, `!` 같은 부정 연산자를 최대한 사용하지 않고 긍정형으로 작성합니다.
  - 값이 있는지는 `Boolean()`으로, 0이 유효한 숫자는 `typeof value === 'number'`로, 특정 값과 같은지는 `===`로 확인합니다.
  - 부정 조건이 필요한 경우 반대 의미의 긍정형 변수를 만들어 조건문에 사용합니다. (예: `!isPopupClick && !isAlertDialogOpen` 대신 `shouldKeepOpen`)
  - 한쪽 조건에서만 확인하는 값은 `!a || b` 대신 삼항 연산자 `a ? b : true`로 작성합니다.
  - 라이브러리 Props가 부정형 이름인 경우 상태를 긍정형으로 두고 전달할 때 변환합니다. (예: `invalid={Boolean(errorMessage)}`)

```typescript
// ✅ 올바른 예
const canSubmit = false;
const hasError = false;
const isEmpty = false;
const isEnabled = true;
const isOpen = true;
const shouldUpdate = true;

// ❌ 잘못된 예
const enabled = false; // 접두사 없음 → isEnabled
const error = false; // 접두사 없음 → hasError
const isNotEmpty = true; // 부정형 이름 → hasItems
const loading = false; // 접두사 없음 → isLoading
const open = true; // 접두사 없음 → isOpen
```

```tsx
// ✅ 올바른 예
const isQuotaOffsetValid = hasQuotaOffset ? hasQuotaLimit : true;
const shouldKeepOpen = isInsideClick || isPopupClick || isAlertDialogOpen;

if (shouldKeepOpen) {
  return;
}

// ❌ 잘못된 예
const isQuotaOffsetValid = !hasQuotaOffset || hasQuotaLimit; // 부정 연산자 → hasQuotaOffset ? hasQuotaLimit : true
const isOutsideClick = !isInsideClick && !isPopupClick && !isAlertDialogOpen; // 부정 연산자 → shouldKeepOpen
```

```tsx
// ✅ 올바른 예
const hasCount = typeof totalCount === 'number';
const hasHeader = Boolean(title) || hasCount || Boolean(actions);

// ❌ 잘못된 예
const hasHeader = title !== undefined || totalCount !== undefined || actions !== undefined; // 부정 비교 → Boolean(title), typeof totalCount === 'number'
```

## 함수 & 메서드

### 함수 이름

함수는 const와 화살표 함수로 작성하고, 이름은 동사 원형과 구체적인 명사로 이루어진 camelCase로 작성합니다.

```typescript
// ✅ 올바른 예
const formatServerTime = (serverTime: string) => {};
const getUserDetail = (userId: string) => {};
const validateLoginForm = (form: LoginForm) => {};

// ❌ 잘못된 예
const doSomething = () => {}; // 모호한 동사
const FormatServerTime = () => {}; // PascalCase 표기법
const get_user_detail = () => {}; // snake_case 표기법
const handleData = () => {}; // handle 접두사는 이벤트 핸들러 전용
const userDetail = () => {}; // 동사 없음
function getUserDetail() {} // function 선언
```

### 이벤트 핸들러

이벤트 핸들러는 const와 화살표 함수로 작성하고, 이름은 `handle-` 접두사를 붙인 camelCase로 작성합니다.

- DOM 이벤트 핸들러는 이벤트가 일어나는 요소를 넣어 `handle{요소}{이벤트}` 형태로 작성하고, 같은 종류의 요소가 여럿이면 용도를 앞에 붙여 `handle{용도}{요소}{이벤트}` 형태로 작성합니다. (예: `handleOverlayClick`, `handleCancelButtonClick`)
- 컴포넌트 이름 끝의 UI 요소 이름이 이벤트가 일어나는 요소와 같으면 요소를 생략하고 `handle{이벤트}` 형태로 작성합니다. (예: `PaymentForm`의 `form` → `handleSubmit`)
- 콜백 Props를 처리하는 핸들러는 Props 이름을 따릅니다. (예: `onSubmit` → `handleSubmit`)
- DOM 이벤트는 함수 전체에 타입을 정의합니다.

```typescript
// ✅ 올바른 예
const handleButtonClick: React.MouseEventHandler<HTMLButtonElement> = (event) => {};
const handleFormSubmit: React.SubmitEventHandler<HTMLFormElement> = (event) => {};
const handleInputChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {};
const handleLoginSuccess = (accessToken: string) => {};

// ✅ 올바른 예: 컴포넌트 이름이 요소 이름으로 끝나는 경우 (PaymentForm)
const handleSubmit: React.SubmitEventHandler<HTMLFormElement> = (event) => {};

// ❌ 잘못된 예
const click = () => {}; // handle- 접두사 없음
const clickHandler = () => {}; // handle- 접두사로 시작 안 함
const handleButtonClick = (event) => {}; // 타입 정의 누락
const handleDo = () => {}; // 모호한 이름
const onButtonClick = () => {}; // on- 접두사는 Props 전용
function handleClick() {} // function 선언
```

### 콜백 Props

콜백 Props는 `on-` 접두사를 붙인 camelCase로 작성하고, 알파벳 순서로 정렬합니다.

```typescript
// ✅ 올바른 예
interface ComponentProps {
  onChange?: (value: string) => void;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  onClose?: () => void;
  onSubmit?: () => void;
}

// ❌ 잘못된 예
interface ComponentProps {
  clickCallback?: () => void; // on- 접두사 없음
  closeFunc?: () => void; // on- 접두사 없음
  handleClick?: () => void; // handle- 접두사는 내부에서 사용
}
```

### 유틸리티 함수

유틸리티 함수는 재사용할 수 있는 순수 함수로 작성하고, const와 화살표 함수를 사용합니다.

- 이름은 구체적인 동사로 시작하는 camelCase로 작성합니다.
- 매개변수 타입을 반드시 정의합니다.

```typescript
// ✅ 올바른 예
export const formatDate = (date: Date) => {};
export const generateQueryKey = (keys: unknown[]) => {};
export const parseFetchError = (error: unknown) => {};

// ❌ 잘못된 예
export const doSomething = () => {}; // 모호한 동사
export const format = (date: Date) => {}; // 불명확한 이름
export const handleData = () => {}; // handle은 이벤트 핸들러 전용
export const queryKey = (keys: unknown[]) => {}; // 동사 없음
export function formatDate() {} // function 선언
```

### 유틸리티 함수 파일

유틸리티 함수 파일은 `camelCase.ts` 형식으로 작성합니다.

```text
✅ 올바른 예
formatDate.ts
generateQueryKey.ts
parseFetchError.ts

❌ 잘못된 예
DateUtils.ts
format_date.ts
FormatDate.ts
```

### 유틸리티 함수 테스트 파일

유틸리티 함수 테스트 파일은 `camelCase.test.ts` 형식으로 작성합니다.

```text
✅ 올바른 예
formatDate.test.ts
generateQueryKey.test.ts

❌ 잘못된 예
FormatDate.test.ts
format-date.test.ts
formatDate.spec.ts
```

## import/export

### 이름 있는 export(Named Export)

필요한 항목만 이름 있는 export로 내보내고, 전체 export(`export *`)는 사용하지 않습니다. 예외는 [FSD_ARCHITECTURE.md — 공개 API](./FSD_ARCHITECTURE.md#42-공개-api)를 따릅니다.

- `export default`는 사용하지 않습니다. 다만, 기본 export가 필요한 Next.js 라우트 파일(`page.tsx`, `layout.tsx` 등), `proxy.ts`, 설정 파일은 예외로 합니다.
- 컴포넌트의 타입은 `{컴포넌트}Props`만 내보냅니다. Prop 값 타입은 `ButtonProps['size']`처럼 Props 타입에서 가져옵니다.

```typescript
// ✅ 올바른 예
export { Button } from './Button';
export type { ButtonProps } from './Button';

// ❌ 잘못된 예 - 전체 export
export * from './Button';

// ❌ 잘못된 예 - Prop 값 타입 export
export type { ButtonProps, ButtonSize, ButtonVariant } from './Button';
```

### 배럴(Barrel) 파일 규칙

슬라이스·컴포넌트 내부에서는 자신이 속한 배럴 파일(`index.ts`)을 참조하지 않고, 상대 경로로 직접 참조합니다.

```typescript
// src/shared/ui/ConfirmDialog/ConfirmDialog.tsx
// ✅ 올바른 예
import { Button } from '../Button';

// ❌ 잘못된 예
import { Button } from '@/shared/ui';
```

### import 순서

import는 다음 순서의 그룹으로 나누고, 그룹 사이에는 빈 줄 한 줄을 넣으며, 그룹 안에서는 알파벳 오름차순으로 정렬합니다.

1. Node.js 내장 모듈, `react`, `next`
2. 외부 라이브러리
3. `@/*` 프로젝트 절대 경로
4. 부모 폴더 경로
5. 같은 폴더 경로
6. 스타일 파일
7. 기타

`npm run lint`로 순서를 자동으로 수정합니다.

```typescript
// ✅ 올바른 예
// 1. Node.js 내장 모듈, react, next
import path from 'node:path';

import { useState } from 'react';

// 2. 외부 라이브러리
import { Select } from '@primer/react';
import { useTranslations } from 'next-intl';

// 3. @/ 프로젝트 절대 경로
import { Link } from '@/shared/i18n';
import { AgentSkillsSymbolMark } from '@/shared/ui';

// 4. 부모 폴더 경로
import { ThemeToggle } from '../ThemeToggle';

// 5. 같은 폴더 경로
import { SymbolMark } from './SymbolMark';

// 6. 스타일 파일
import styles from './Header.module.scss';

// ❌ 잘못된 예
import { AgentSkillsSymbolMark } from '@/shared/ui';
import { useState } from 'react';
import { ThemeToggle } from '../ThemeToggle';
import { Select } from '@primer/react';
import styles from './Header.module.scss';
```

### 타입 전용 import

타입은 `type` 키워드로 가져오고, 값 import와 분리해서 작성합니다.

```typescript
// ✅ 올바른 예
import { routing } from '@/shared/i18n';
import type { Locale } from '@/shared/i18n';

// ❌ 잘못된 예
import { RepositoryTreeNode } from '@/shared/api';
import { routing, type Locale } from '@/shared/i18n';
```

## 정적 파일

### 이미지 파일

이미지 파일은 kebab-case 형식으로 작성합니다.

- 변형은 하이픈 뒤 접미사로 작성합니다. (예: `-dark`, `-light`, `-circle`)
- 외부 아이콘을 사용하는 경우 원본 이름을 그대로 두고 변형만 접미사로 덧붙입니다.

```text
✅ 올바른 예
app-icon-dark.svg
favicon-light.svg
hero-light.jpg
comment-discussion-circle.png

❌ 잘못된 예
app-icon_dark.svg
favicon_light.svg
heroLight.jpg
comment_discussion_circle.png
```

## 요약

함수는 const와 화살표 함수로 작성하고, function 선언은 사용하지 않습니다. 다만, Next.js 라우트 파일의 기본 export는 예외로 합니다.

- `interface`를 우선 사용하고, 유니온·인터섹션 타입은 `type`을 사용합니다.
- enum 대신 유니온 타입을 사용합니다.
- Props 속성은 알파벳 순서로 정렬합니다.
- 이벤트 핸들러는 `handle-` 접두사를, 콜백 Props는 `on-` 접두사를 사용합니다.
- 스타일 파일은 `.module.scss`로 작성하고, 스타일 클래스는 컴포넌트와 동일한 계층으로 중첩합니다.
- 전체 export(`export *`)를 사용하지 않고, 슬라이스·컴포넌트 내부에서 자신이 속한 배럴 파일을 참조하지 않습니다.

| **구분**         | **규칙**                               | **예**                    |
| ---------------- | -------------------------------------- | ------------------------- |
| 컴포넌트         | PascalCase + UI 요소 이름(전체 단어)   | Button, ProfileSection    |
| 테스트 파일      | `ComponentName.test.tsx`               | Button.test.tsx           |
| 스토리 파일      | `ComponentName.stories.tsx`            | Button.stories.tsx        |
| Props 인터페이스 | PascalCase + `-Props` 접미사           | ButtonProps               |
| 함수             | camelCase + 동사                       | getUserDetail, formatDate |
| 이벤트 핸들러    | `handle-` 접두사                       | handleButtonClick         |
| 콜백 Props       | `on-` 접두사                           | onClick, onChange         |
| 전역 상수        | SCREAMING_CASE                         | BASE_URL                  |
| Enum 형태 객체   | SCREAMING_CASE                         | ENVIRONMENT               |
| 로컬 변수        | camelCase                              | isActive, userName        |
| 값의 성격 접미사 | 마지막 단어로 값의 성격 표시           | totalCount, commitSha     |
| 시간 단위 접미사 | `_MS`, `_SECONDS` 등의 단위 표시       | REVALIDATE_SECONDS        |
| Boolean 변수     | `is`, `has`, `should` 등의 접두사 사용 | isOpen, hasError          |
| 이미지 파일      | kebab-case + 변형 접미사               | hero-light.jpg            |
