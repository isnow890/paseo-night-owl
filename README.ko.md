<p align="center"><img src="assets/icon.png" width="88" alt=""></p>
<h1 align="center">Night Owl for Paseo</h1>
<p align="center">Paseo 테마 목록에서 Night Owl과 Light Owl을 선택할 수 있습니다.</p>
<p align="center"><a href="README.md">English</a> · <a href="#설치">설치</a> · <a href="#light-owl">Light Owl</a> · <a href="#테마-선택">테마 선택</a></p>

![짙은 남색 배경에 파란 링크와 보라색 보내기 버튼이 있는 Night Owl 미리보기](assets/night-owl-ko.png)

VS Code에서 늘 Night Owl을 써 왔습니다. Paseo를 쓰기 시작하니 에디터에서 대화창으로 넘어올 때마다 익숙한 남색 배경이 그리웠습니다. 그 색을 Paseo에서도 쓰고 싶어 이 플러그인을 만들었습니다.

[Night Owl](https://github.com/sdras/night-owl-vscode-theme)을 만들고 누구나 쓸 수 있게 공개해 주신 [Sarah Drasner](https://github.com/sdras)께 감사드립니다.

## 설치

Paseo **0.22.3 이상**에서 사용할 수 있습니다. 호스트의 **설정 → 플러그인**에서 플러그인을 활성화하세요. Paseo 플러그인은 신뢰한 코드로 실행됩니다. 설치 전에 [색상 정의](index.client.ts)와 [데스크톱·웹 스타일](client/interactions.ts)을 확인할 수 있습니다.

Paseo CLI로 [npm 패키지](https://www.npmjs.com/package/@isnow890/paseo-night-owl)를 설치하세요.

```sh
paseo plugin add npm:@isnow890/paseo-night-owl
```

<details>
<summary>GitHub에서 직접 설치하기</summary>

```sh
paseo plugin add git:isnow890/paseo-night-owl
```

</details>

**설정 → 모양(Appearance)**에서 **Night Owl** 또는 **Light Owl**을 선택하세요. 운영체제 설정을 다시 따르려면 **시스템**을 고르면 됩니다. 코드 구문 강조는 **Syntax**에서 따로 설정합니다.

## Night Owl

사이드바와 대화창에 같은 남색을 썼습니다. 도구 호출이 여러 줄 이어져도 본문에 집중할 수 있도록 작업 카드의 배경은 살짝만 밝게 했습니다. 데스크톱과 웹에서는 보내기 버튼과 GenUI의 주요 버튼이 짙은 보라색으로 표시됩니다. 모델이나 추론 수준 버튼에 마우스를 올리면 글자가 흰색으로 바뀌고, 열린 메뉴와 선택한 항목은 남색으로 은은하게 강조됩니다.

## Light Owl

부드러운 흰색 바탕에 연회색 사이드바와 청록색 링크를 조합했습니다. 버튼은 Paseo 기본 스타일을 따릅니다.

![같은 예시 대화에 Light Owl을 적용한 모습](assets/light-owl-ko.png)

## 테마 선택

![Night Owl을 선택한 Paseo 테마 목록과 Light Owl 항목](assets/picker-ko.png)

대화 화면은 예시 데이터로 작업공간을 재구성해 이 플러그인의 색상과 스타일을 적용한 미리보기입니다. 테마 목록은 Paseo 0.23의 테마 선택 컴포넌트를 따로 실행해 캡처했습니다. 실제 화면 배치는 환경에 따라 달라질 수 있습니다.

## 호환성과 개인정보

Night Owl의 버튼 강조 효과는 데스크톱과 웹의 화면 구조와 CSS 지원 여부에 따라 달라집니다. 모바일 앱에서는 버튼과 링크에 같은 색을 쓰고 화살표는 남색으로 표시합니다. 두 곳에서 모두 잘 보이도록 데스크톱의 보라색을 밝게 조정했습니다. 화면 구조가 바뀌거나 브라우저에서 기능을 지원하지 않으면 일부 버튼은 기본 파란색으로 표시될 수 있습니다.

플러그인은 클라이언트에서만 실행됩니다. 활성 버튼을 강조하기 위해 메뉴의 포커스와 선택 상태를 확인합니다. 대화나 파일을 읽지 않으며 외부 요청을 보내거나 사용 통계를 수집하지 않습니다.

## 개발

테스트에는 Node.js 24를 사용합니다. Git에서 설치할 때는 빌드가 필요 없습니다.

```sh
npm ci --ignore-scripts
npm run typecheck
npm test
```

## 원작과 출처

VS Code용 Night Owl 2.1.1의 색상을 Paseo에 맞게 조정한 비공식 플러그인입니다. 원작은 © 2018 Sarah Drasner이며 [원본 MIT 라이선스](NIGHT-OWL-LICENSE.md)를 포함했습니다. 올빼미 아이콘은 이 플러그인을 위해 새로 그렸습니다. 예시 화면에는 [Lucide 아이콘](assets/LUCIDE-LICENSE.txt)을 사용했습니다.
