# FSD 아키텍처

- [1. 개요](#1-개요)
  - [1.1 구성 단위](#11-구성-단위)
  - [1.2 프로젝트 규칙](#12-프로젝트-규칙)
- [2. 레이어](#2-레이어)
  - [2.1 레이어 구성](#21-레이어-구성)
  - [2.2 참조 규칙](#22-참조-규칙)
  - [2.3 shared](#23-shared)
  - [2.4 entities](#24-entities)
  - [2.5 features](#25-features)
  - [2.6 widgets](#26-widgets)
  - [2.7 \_pages](#27-_pages)
  - [2.8 \_app](#28-_app)
- [3. 슬라이스](#3-슬라이스)
  - [3.1 슬라이스 구성](#31-슬라이스-구성)
  - [3.2 슬라이스 그룹](#32-슬라이스-그룹)
  - [3.3 이름 표기](#33-이름-표기)
- [4. 세그먼트](#4-세그먼트)
  - [4.1 세그먼트 구성](#41-세그먼트-구성)
  - [4.2 공개 API](#42-공개-api)
- [5. 개발](#5-개발)
  - [5.1 하위 레이어 전환 시점](#51-하위-레이어-전환-시점)
  - [5.2 자산 관리](#52-자산-관리)
  - [5.3 린트](#53-린트)

## 1. 개요

`src`는 [FSD(Feature-Sliced Design)](https://feature-sliced.design/docs) 방법론에 따라 구성합니다. 정의와 규칙은 FSD 공식 문서와 공식 린터 [Steiger](https://github.com/feature-sliced/steiger)를 우선으로 따르고, 공식 문서가 정하지 않은 부분만 프로젝트 규칙으로 정합니다. 각 정의의 출처는 정의 아래에 작성합니다.

파일이나 폴더를 새로 만들거나, 모듈을 둘 레이어를 정하거나, import 경로를 검토하는 경우 이 지침을 따릅니다.

### 1.1 구성 단위

FSD는 레이어, 슬라이스, 세그먼트 3단계로 코드를 나눕니다.

| **구분**          | **나누는 기준**                                                 | **예**                                  |
| ----------------- | --------------------------------------------------------------- | --------------------------------------- |
| 레이어(Layer)     | `src` 바로 아래에서 책임과 의존 관계에 따라                     | `_pages`, `features`, `shared`          |
| 슬라이스(Slice)   | 레이어 안에서 제품·비즈니스에서의 의미에 따라                   | `_pages/home`, `features/event-tracker` |
| 세그먼트(Segment) | 슬라이스(또는 슬라이스가 없는 레이어) 안에서 기술적 성격에 따라 | `api`, `model`, `ui`                    |

> 출처: [Layers](https://feature-sliced.design/docs/reference/layers), [Slices and segments](https://feature-sliced.design/docs/reference/slices-segments)

### 1.2 프로젝트 규칙

공식 문서가 정하지 않은 프로젝트 규칙은 다음 표와 같습니다.

| **규칙**                                                 | **위치**                       |
| -------------------------------------------------------- | ------------------------------ |
| 슬라이스 이름은 kebab-case, `features`는 단수형          | [3.3 이름 표기](#33-이름-표기) |
| `_pages`의 슬라이스 이름은 라우트 경로를 따름            | [2.7 \_pages](#27-_pages)      |
| 페이지 파일 이름은 라우트 경로에 `-Page` 접미사          | [2.7 \_pages](#27-_pages)      |
| GitHub 조회 함수는 `shared/api`에 작성                   | [2.3 shared](#23-shared)       |
| `proxy.ts`는 공개 API를 거치지 않고 필요한 파일만 import | [4.2 공개 API](#42-공개-api)   |

## 2. 레이어

레이어는 `src` 바로 아래에 소문자 이름으로 두는 폴더입니다. 레이어의 의미는 표준으로 정해져 있으므로 새 레이어를 추가하지 않습니다.

> 출처: [Layers](https://feature-sliced.design/docs/reference/layers)

### 2.1 레이어 구성

레이어는 위에서부터 `app`, `pages`, `widgets`, `features`, `entities`, `shared` 순서로 쌓습니다. 모든 레이어를 사용할 필요는 없습니다.

Next.js의 `app`, `pages` 폴더와 충돌하지 않도록 `app`, `pages` 레이어의 이름은 `_app`, `_pages`로 작성합니다. Next.js 라우트는 루트 `app`에 두고, `src`에는 FSD 레이어만 둡니다.

```text
app              # Next.js 라우트
proxy.ts         # Next.js 미들웨어
src
├── _app
├── _pages
├── features
└── shared
```

- `processes` 레이어는 지원을 중단했으므로 사용하지 않습니다.
- `entities` 레이어의 폴더는 첫 슬라이스를 추가할 때 만듭니다.
- `widgets` 레이어는 사용하지 않습니다. ([2.6 widgets](#26-widgets))

> 출처: [Layers](https://feature-sliced.design/docs/reference/layers), [Usage with Next.js](https://feature-sliced.design/docs/guides/tech/with-nextjs)

### 2.2 참조 규칙

슬라이스 안의 모듈은 자신보다 아래 레이어에 있는 슬라이스만 import할 수 있습니다. 같은 레이어의 다른 슬라이스는 import하지 않습니다.

- 루트 `app`의 라우트 파일은 `_app`, `_pages`, `shared`를 import할 수 있습니다.
- `_app`과 `shared`는 레이어이자 슬라이스 하나로 취급합니다. 두 레이어는 세그먼트로 바로 구성하고, 세그먼트끼리는 서로 import할 수 있습니다.

```ts
// ✅ 올바른 예: _pages가 아래 레이어인 features를 import합니다.
// src/_pages/owner-repo-slug/ui/Article/Article.tsx

import { Toc } from '@/features/repository-markdown';

// ❌ 잘못된 예: _pages가 위 레이어인 _app을 import합니다.
// src/_pages/home/ui/HomePage.tsx

import { HomeLayout } from '@/_app/layout';
```

> 출처: [Layers — Import rule on layers](https://feature-sliced.design/docs/reference/layers#import-rule-on-layers)

### 2.3 shared

앱의 기반이 되는 레이어입니다. 백엔드, 서드파티 라이브러리, 환경과 연결하는 코드와 범위가 좁은 자체 라이브러리를 둡니다. 비즈니스 도메인이 없으므로 슬라이스를 만들지 않습니다.

| **세그먼트** | **내용**                                                 |
| ------------ | -------------------------------------------------------- |
| `api`        | GitHub API 클라이언트, 조회 함수, 응답 타입              |
| `i18n`       | next-intl 라우팅·내비게이션·요청 설정, 번역 메시지       |
| `lib`        | 내부 라이브러리. 라이브러리마다 하나의 관심사만 다룹니다 |
| `styles`     | SCSS 변수, 믹스인                                        |
| `theme`      | 색상 모드                                                |
| `ui`         | 비즈니스 로직이 없는 공용 UI, 로고                       |

- GitHub 조회 함수는 `shared/api/github`에 함수마다 파일을 나눠 작성하고, `shared/api/index.ts`에서 다시 export합니다.
- `shared/api`는 서버에서만 실행합니다. 클라이언트 컴포넌트는 타입만 `import type`으로 import합니다.
- `shared/styles`의 변수와 믹스인은 컴포넌트 SCSS에서 `@use 'variables' as *;`, `@use 'mixins' as *;`로 가져옵니다.

> 출처: [Layers — Shared](https://feature-sliced.design/docs/reference/layers#shared)

### 2.4 entities

프로젝트가 다루는 실제 개념을 나타내는 레이어입니다. 보통 비즈니스가 제품을 설명할 때 사용하는 용어로 슬라이스를 나눕니다. (예: `repository`, `skill`)

- 슬라이스에는 데이터 저장소와 검증 스키마(`model`), 엔티티 관련 API 요청 함수(`api`), 여러 페이지에서 같은 모양으로 재사용하는 표시 UI(`ui`)를 둡니다.
- 엔티티 간 상호 작용의 비즈니스 로직은 `features`나 `_pages` 같은 위 레이어에 둡니다.
- 한 엔티티의 데이터가 다른 엔티티를 포함하는 경우 `@x` 표기로 교차 참조용 공개 API를 만듭니다. `@x` 표기는 `entities` 레이어에서만 사용합니다. ([4.2 공개 API](#42-공개-api))

> 출처: [Layers — Entities](https://feature-sliced.design/docs/reference/layers#entities), [Layers — Entity relationships](https://feature-sliced.design/docs/reference/layers#entity-relationships)

### 2.5 features

사용자가 하고 싶어 하는 앱의 주요 동작을 두는 레이어입니다. (예: `event-tracker`, `repository-markdown`)

- 모든 것을 기능으로 만들지 않습니다. 여러 페이지에서 재사용하는 동작이 기능의 좋은 기준입니다.
- 슬라이스에는 동작을 수행하는 UI(`ui`), 동작에 필요한 API 호출(`api`), 검증과 내부 상태(`model`), 피처 플래그(`config`)를 둡니다.

> 출처: [Layers — Features](https://feature-sliced.design/docs/reference/layers#features)

### 2.6 widgets

재사용하는 UI 블록을 두는 레이어이지만, FSD 공식 문서는 이 레이어의 사용을 권장하지 않습니다. UI 블록에 데이터 조회, 상태 관리, 이벤트 처리가 함께 들어가면 `features`와 경계가 모호해지기 때문입니다.

UI 블록은 `widgets`에 만들지 않고 다음 표의 위치에 둡니다.

| **UI 블록**                                    | **위치**   |
| ---------------------------------------------- | ---------- |
| 특정 화면에만 사용하는 조합                    | `_pages`   |
| 여러 페이지에서 재사용하는 사용자 동작과 그 UI | `features` |
| 비즈니스 맥락이 없는 공용 UI                   | `shared`   |
| 앱 전체 레이아웃                               | `_app`     |

> 출처: [Layers — Widget](https://feature-sliced.design/docs/reference/layers#widget)

### 2.7 \_pages

웹 사이트를 구성하는 화면을 두는 레이어입니다.

- 페이지 하나가 보통 슬라이스 하나입니다. 재사용하지 않는 UI 블록은 페이지 슬라이스 안에 둡니다.
- 슬라이스 이름은 라우트 경로를 kebab-case로 이어 붙여 작성합니다. (예: `/[owner]/[repo]/[[...slug]]` → `owner-repo-slug`) 루트 경로는 `home`으로 작성합니다.
- 슬라이스 안에 다른 슬라이스를 두지 않습니다.
- 세그먼트는 공식 세그먼트 이름(`api`, `config`, `lib`, `model`, `ui`)을 그대로 사용하고, 이름 앞에 `_`를 붙이지 않습니다.
- 페이지 파일은 `ui` 세그먼트에 두고, 라우트 경로를 PascalCase로 이어 붙인 뒤 `-Page` 접미사를 추가합니다. (예: `OwnerRepoSlugPage.tsx`)
- 슬라이스 `index.ts`는 페이지 컴포넌트와 라우트 파일, `_app` 레이어가 사용하는 모듈만 export합니다.

```text
// src/_pages

home
├── lib
├── ui
│   ├── HeroSection
│   └── HomePage.tsx
└── index.ts                 # 공개 API
owner-repo-slug
├── lib
├── ui
│   ├── Article
│   ├── OwnerRepoSlugLoadingPage.tsx
│   └── OwnerRepoSlugPage.tsx
└── index.ts
```

> 출처: [Layers — Pages](https://feature-sliced.design/docs/reference/layers#pages), [Slices and segments — Segments](https://feature-sliced.design/docs/reference/slices-segments#segments)

### 2.8 \_app

앱 전체에 관한 코드를 두는 레이어입니다. 슬라이스 없이 세그먼트로 바로 구성합니다.

| **세그먼트** | **내용**                                |
| ------------ | --------------------------------------- |
| `api-routes` | API 라우트 구현                         |
| `layout`     | 레이아웃, 머리글, 사이드바, 플로팅 버튼 |
| `styles`     | 전역 스타일                             |
| `theme`      | Primer 테마 프로바이더                  |

- 루트 `app`에는 라우트 파일만 둡니다. 레이아웃과 API 라우트는 `_app`에 구현하고 라우트 파일에서 다시 export합니다.
- `revalidate`, `generateMetadata`, `generateStaticParams`는 라우트 파일에 작성합니다.

```ts
// app/[locale]/(home)/layout.tsx

export { HomeLayout as default } from '@/_app/layout';
```

> 출처: [Layers — App](https://feature-sliced.design/docs/reference/layers#app), [Usage with Next.js](https://feature-sliced.design/docs/guides/tech/with-nextjs)

## 3. 슬라이스

### 3.1 슬라이스 구성

슬라이스는 제품·비즈니스·애플리케이션에서의 의미에 따라 코드를 묶습니다. `_app`과 `shared`는 슬라이스를 만들지 않습니다.

- 이상적인 슬라이스는 같은 레이어의 다른 슬라이스와 독립적이고(결합도 0), 주된 목적과 관련된 코드 대부분을 포함합니다(높은 응집도).
- 슬라이스 안의 코드는 자유롭게 구성할 수 있지만, 다른 슬라이스가 사용할 공개 API를 반드시 제공합니다. ([4.2 공개 API](#42-공개-api))

```text
src
└── features
    ├── event-tracker          # 이벤트 추적
    └── repository-markdown    # 문서 목차
```

> 출처: [Slices and segments — Slices](https://feature-sliced.design/docs/reference/slices-segments#slices), [Slices and segments — Zero coupling and high cohesion](https://feature-sliced.design/docs/reference/slices-segments#zero-coupling-high-cohesion)

### 3.2 슬라이스 그룹

밀접하게 관련된 슬라이스는 폴더 하나로 묶을 수 있습니다. 슬라이스 그룹은 선택 사항이며, 슬라이스가 많아져 평면 구조로 찾기 어려운 경우에만 사용합니다.

- 슬라이스 그룹은 슬라이스가 아닙니다. 그룹 폴더에는 세그먼트, 공개 API, 공유 코드를 두지 않습니다.
- 그룹 안의 슬라이스에도 다른 슬라이스와 같은 격리 규칙을 적용합니다.
- 같은 주제의 페이지가 목록, 상세, 생성처럼 여러 개인 경우 `_pages`에도 사용할 수 있습니다.

```text
_pages
└── settings       # 슬라이스 그룹
    ├── account    # 슬라이스
    └── language
```

> 출처: [Slice groups](https://feature-sliced.design/docs/reference/slice-groups), [Slice groups — pages](https://feature-sliced.design/docs/reference/slice-groups#pages)

### 3.3 이름 표기

슬라이스 이름은 앱의 비즈니스 도메인에 따라 정하며, 공식 문서는 표기를 정하지 않습니다. 이 프로젝트는 kebab-case로 작성하고, `features`, `entities`는 단수형으로 작성합니다. `_pages`는 라우트 경로를 따라 작성합니다.

```text
✅ 올바른 예
features/event-tracker
_pages/owner-repo-slug

❌ 잘못된 예
features/event-trackers
features/eventTracker
```

> 출처: [Slices and segments — Slices](https://feature-sliced.design/docs/reference/slices-segments#slices)

## 4. 세그먼트

### 4.1 세그먼트 구성

세그먼트는 기술적 성격에 따라 코드를 묶습니다. 표준 세그먼트 이름은 다음 표와 같습니다.

| **세그먼트** | **내용**                                                   |
| ------------ | ---------------------------------------------------------- |
| `api`        | 백엔드 상호 작용: 요청 함수, 데이터 타입, 매퍼             |
| `config`     | 설정 파일, 피처 플래그                                     |
| `lib`        | 슬라이스 안의 다른 모듈이 사용하는 라이브러리 코드         |
| `model`      | 데이터 모델: 스키마, 인터페이스, 스토어, 비즈니스 로직     |
| `ui`         | UI 표시와 관련된 모든 것: UI 컴포넌트, 일자 포맷터, 스타일 |

- 사용자 정의 세그먼트를 만들 수 있으며, 주로 `_app`과 `shared`에 만듭니다.
- 세그먼트 이름은 내용의 본질이 아니라 목적을 나타냅니다. `components`, `hooks`, `types`처럼 본질을 나타내는 이름은 사용하지 않습니다. Steiger `fsd/segments-by-purpose` 규칙이 금지하는 `providers`, `context`, `store` 같은 이름도 사용하지 않습니다.

```text
// src/features/repository-markdown

repository-markdown
├── ui
│   ├── Toc
│   ├── TocStore.ts
│   └── index.ts
└── index.ts     # 공개 API
```

> 출처: [Slices and segments — Segments](https://feature-sliced.design/docs/reference/slices-segments#segments)

### 4.2 공개 API

공개 API는 슬라이스와 슬라이스를 사용하는 코드 사이의 계약입니다. 모든 슬라이스(슬라이스가 없는 레이어는 세그먼트)는 공개 API를 정의하고, 슬라이스 밖에서는 공개 API만 import합니다.

- 공개 API는 `index.ts`에서 다시 export하는 방식으로 작성하고, 필요한 모듈만 노출합니다.
- `export *`를 사용하지 않고 이름 있는 `export`만 작성합니다. `export *`는 슬라이스의 인터페이스를 알기 어렵게 하고, 내부 모듈을 노출합니다.
- `shared/ui`, `shared/lib`는 서로 관계없는 모듈의 모음이므로 컴포넌트나 라이브러리마다 `index.ts`를 둘 수 있습니다. (예: `@/shared/ui/Button`)
- 같은 레이어의 슬라이스를 import해야 하는 경우 `entities` 레이어에서만 `@x` 표기를 사용합니다. (예: `entities/song/@x/artist.ts`)
- `proxy.ts`는 예외로 `@/shared/i18n/routing`을 직접 import합니다. `@/shared/i18n`을 import하면 내비게이션 모듈까지 미들웨어에 포함합니다.

```ts
// src/features/repository-markdown/index.ts

// ✅ 올바른 예: 외부로 export하는 모듈을 명확하게 정의합니다.
export { Toc, TocStore, useTocHeadings } from './ui';
export type { TocHeading } from './ui';

// ❌ 잘못된 예
export * from './ui';
```

다른 슬라이스의 모듈은 세그먼트나 파일 경로가 아니라 슬라이스 `index.ts`로 import합니다. 세그먼트 `index.ts`는 슬라이스 안에서만 사용합니다.

```ts
// ✅ 올바른 예
import { Toc } from '@/features/repository-markdown';

// ❌ 잘못된 예
import { Toc } from '@/features/repository-markdown/ui';
import { Toc } from '@/features/repository-markdown/ui/Toc';
```

> 출처: [Public API](https://feature-sliced.design/docs/reference/public-api), [Slices and segments — Public API rule on slices](https://feature-sliced.design/docs/reference/slices-segments#public-api-rule-on-slices), [Public API — Public API for cross-imports](https://feature-sliced.design/docs/reference/public-api#public-api-for-cross-imports), [Public API — Large bundles and broken tree-shaking in Shared](https://feature-sliced.design/docs/reference/public-api#large-bundles)

## 5. 개발

### 5.1 하위 레이어 전환 시점

처음에는 페이지 슬라이스 안에 코드를 작성하고, 여러 페이지에서 재사용하는 시점에 아래 레이어로 옮깁니다.

- 재사용하지 않는 UI 블록은 페이지 슬라이스에 그대로 둡니다.
- 여러 페이지에서 재사용하는 사용자 동작은 `features`로, 여러 페이지에서 같은 모양으로 표시하는 도메인 데이터는 `entities`로 옮깁니다.
- 비즈니스 맥락이 없는 코드는 `shared`로 옮깁니다.

> 출처: [Layers — Pages](https://feature-sliced.design/docs/reference/layers#pages), [Layers — Features](https://feature-sliced.design/docs/reference/layers#features), [Layers — Widget](https://feature-sliced.design/docs/reference/layers#widget)

### 5.2 자산 관리

자산은 코드와 같은 원칙으로 사용하는 컴포넌트 가까이에 두고, 유형이 아니라 쓰임새로 묶습니다. 모든 정적 파일을 모으는 `assets` 세그먼트나 `assets` 폴더는 사용하지 않습니다.

| **사용 범위**                 | **위치**                                           |
| ----------------------------- | -------------------------------------------------- |
| 컴포넌트 하나                 | 그 컴포넌트 폴더                                   |
| 한 슬라이스의 여러 컴포넌트   | 슬라이스 `ui/` 또는 쓰임새로 이름을 지은 하위 폴더 |
| 여러 슬라이스                 | `shared/ui/`                                       |
| 전역 스타일                   | `_app/styles/`                                     |
| 브라우저 주소로 접근하는 파일 | `public/`                                          |

> 출처: [Handling Assets](https://feature-sliced.design/docs/guides/examples/handling-assets)

### 5.3 린트

Steiger 권장 설정(`fsd.configs.recommended`)으로 FSD 구조를 검사합니다. `lint` 스크립트가 ESLint와 Steiger를 함께 실행하고, `lint:fsd` 스크립트는 Steiger만 실행합니다.

- 위반이 있는 경우 규칙을 끄지 않고 구조를 수정합니다.
- `shared/styles`는 SCSS 파일만 두고 `index.ts`를 만들지 않으므로, `fsd/public-api` 규칙을 이 폴더에서만 끕니다.

> 출처: [Steiger](https://github.com/feature-sliced/steiger)
