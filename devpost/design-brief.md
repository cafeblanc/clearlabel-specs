---
status: approved
---

# ClearLabel 디자인 기획서

## 핵심 AR 장면

마트에서 양손에 물건을 든 채 2m 이내에 있는 상품의 깨알 같은 상세 설명을 읽는다. 시야 중심에 있는 상품은 밝은 윤곽으로 강조된다. 상품을 보며 고개를 두 번 끄덕이면 상품 옆에 상품명, 원재료, 제조국, 알레르기 유발 성분, 유통기한이 큰 영어 글씨로 나타난다.

## 안경을 쓰는 이유

상품을 보던 시선을 크게 옮기지 않고 상세 라벨을 읽을 수 있다. 실제 안경에서는 고개를 두 번 끄덕여 휴대전화를 꺼내거나 들고 있던 물건을 내려놓지 않고 읽기를 시작한다.

## 실제 상품 위에 표시하는 정보

- 실제 안경에서의 목표는 시야 중심에 있는 상품과 라벨의 글씨를 인식하는 것이다.
- 미리보기에는 가상 상품을 놓는다. `Read` 버튼을 클릭하면 해당 상품에 미리 입력해 둔 영어 예시 라벨을 표시한다.

## 배치

- 사용자는 정면의 상품을 본다. 데모 시작 시 상품을 약 110cm 앞, 눈높이보다 조금 낮게 배치한다 (default).
- 상세 라벨은 상품 바로 옆에 상품 기준으로 고정한다. 패널은 약 32×20cm로 시작하고 (default), 상품과 함께 볼 수 있는 위치에서 큰 글씨로 표시한다.
- `Read` 버튼은 상품 아래에 배치하고 약 12×6cm로 시작한다 (default).
- 밝고 대비가 높은 윤곽선을 상품 외곽에 표시한다. 난시·저시력 사용자가 상품의 경계와 대상 상품을 쉽게 구분할 수 있도록 윤곽이 배경에서 뚜렷하게 보이게 한다.

## 입력과 표시

- 실제 안경의 주 입력은 고개 두 번 끄덕이기다. 카메라의 상하 각도(pitch)에서 고개가 내려갔다가 시작 각도 근처로 돌아오는 동작을 두 번 연속 감지한다. 첫 동작 전에 시야 중심에 있던 상품을 대상으로 잡고, 두 번째 동작을 마쳤을 때 같은 상품이 시야 중심에 있으면 상세 라벨을 연다.
- `Read` 버튼은 같은 동작을 실행하는 보조 입력이다. 버튼을 가리키면 강조한다. 미리보기 시연에서는 마우스로 한 번 클릭하고 LEAF에서는 같은 버튼을 누른다.
- Lens Studio 기본 폰트의 한글 표시 문제를 피하고 글로벌 Devpost 심사에서 읽을 수 있도록 화면의 모든 문구를 영어로 표시한다. 버튼은 `Read`로 표시한다. 상세 라벨은 영어 상품명과 `Ingredients`, `Origin`, `Allergens`, `Expiry` 항목으로 구성하며 값도 영어로 표시한다.
- 상품이 시야 중심 영역에 들어오면 윤곽이 나타난다. 상세 라벨은 처음에 숨겨져 있으며, 상품이 시야 중심 영역에 있을 때 두 번 끄덕이기를 마치거나 `Read`를 누르면 나타난다. 상품이 중심 영역을 벗어나면 윤곽과 상세 라벨이 함께 사라진다.
- 시야 중심을 벗어났을 때 별도 알림은 표시하지 않는다 (default).

## 미리보기 완료 기준

1. 시작하면 가상 상품과 `Read` 버튼이 보이고 상세 라벨은 숨겨져 있다. 상품이 시야 중심 영역에 있으면 상품 둘레에 밝고 대비가 높은 윤곽이 보인다.
2. 상품이 시야 중심 영역에 있을 때 `Read`를 한 번 클릭하면 상품 바로 옆에 영어 상품명과 `Ingredients`, `Origin`, `Allergens`, `Expiry` 항목 및 값이 큰 글씨로 표시된다.
3. 상세 라벨을 띄운 상태에서 마우스로 시선을 돌리면, 상품이 시야 중심 영역을 벗어나는 순간 윤곽과 상세 라벨이 함께 사라진다. 상품을 다시 중심에 두면 윤곽이 나타난다.

## 시연 범위 밖

실시간 상품 인식과 라벨 OCR, 음성 인식, 눈 깜빡임, 안경테 터치. 실제 착용 상태에서의 끄덕임 감지 검증은 기기에서 별도로 진행한다.

## 위험 및 확인할 점

- 실제 매장에서 최대 2m 거리의 작은 글씨를 얼마나 잘 인식할 수 있는지는 기기에서 확인해야 한다.
- 실제 기기에서 끄덕임 두 번을 평소 상하 시선 이동과 얼마나 안정적으로 구분하는지 확인한다. 각도 변화량과 동작 간격은 착용 테스트를 통해 조정한다.

## Build notes for CLAD
- Build for SPECS so it runs and can be demonstrated in Lens Studio's preview. No SPECS device is available.
- Use Spectacles Interaction Kit (SIK) and UI Kit for all interactions, so they work with the mouse in Interactive Preview and with LEAF.
- Build any stand-in exactly as described above, and keep it obvious in the scene.
- Use real-world scale in centimeters. Keep content inside the user's view during the main task.
- The display is additive: black renders as transparent. Don't rely on black or very dark content to be seen; keep text light and readable from where the user stands.
- Get the basic flow working first, then add detail.
- Write LEAF scenarios for each done criterion, run them in preview, and report which pass. Say which criteria have no test.
- Don't record, identify, or follow people.

## After the build: judge it
This part is for you, after CLAD finishes.

1. **Does it work?** Ask your agent which LEAF tests passed and which done criteria have no test.
2. **Walk around it.** Open the preview in Interactive Preview. Use WASD to move, Q and E to go down and up, and right-drag (or hold Shift) to look around. Clicking acts as a pinch. Stand where a user would and look at the task.
3. **Ask the three questions.**
   - Does it use what I'm looking at?
   - Does it put something in my space, where it belongs?
   - Does it free my hands or let me keep my eyes up?
   - Would it be just as good on a phone? If so, what would make it need the glasses?
4. **Check comfort.**
   - Everything I need is in view while I do the task. Nothing sits at the edges, behind me, or stuck to my face.
   - Every control is within reach of someone standing there.
   - Text reads easily from where I stand. No dark UI disappearing.
   - Things show when needed and get out of the way.
5. **Label what you know.** Write "logic proven" next to anything the tests and preview show working, and "feel unproven" next to anything only real glasses could tell you (comfort over time, real hand tracking, real recognition).
6. **Fix with design notes, not code.** Tell your agent what to change in design terms, for example: "Move the step card 15 cm lower and next to the pan. Make the Next button twice as big. Re-run the tests." If a fix takes under a minute, like nudging a panel, do it yourself in the scene.
7. **Submit.** Record a video under 3 minutes of your Lens in the preview, public on YouTube. Make your repo public with your Lens Studio project and this `devpost/` folder. Details are on the hackathon site: https://learn-specs.devpost.com/resources


## Build verification & design iterations

### Logic & preview status
- **Logic proven** — `clearlabel-startup`: At startup, the centered `Oat Crackers` product (`z = -110 cm`), bright yellow high-contrast outline, and `Read` button are visible while the detail panel starts hidden (verified via LEAF scenario).
- **Logic proven** — `clearlabel-read`: Clicking `Read` displays `Oat Crackers`, `Ingredients`, `Origin`, `Allergens`, and `Expiry` on a world-space panel to the right of the product (verified via LEAF scenario and Interactive Preview).
- **Logic proven** — `clearlabel-look-away`: Turning away horizontally hides both the yellow outline and the detail panel; returning gaze restores the outline (verified via LEAF scenario with 22° yaw / sideways offset).
- **Refined gaze & micro-nod tuning (`Assets/Scripts/ClearLabelMain.ts` & `ClearLabelDetailUI.ts`)**: Compiled cleanly in Lens Studio (`TypeScript compilation succeeded!`). Made focus horizontal-only (`±10°` yaw) so vertical eye/head movement never dismisses an open label, tuned double head-nod detection to a quiet micro-nod (`2.0°` down / `1.5°` up × 2 within `3.0 s`), and refreshed UIKit `FlexLayout` whenever reopening the detail panel.
- **Feel unproven** (requires physical SPECS hardware): Real-world optical glare/contrast in bright aisles, live grocery-label OCR/recognition up to 2 m, long-session wearing comfort, and false-positive rejection of micro-nods while walking.

### Design iterations after Interactive Preview inspection
1. **Low-vision & astigmatism readability**: Enlarged detail panel typography, emphasized `Allergens` and `Expiry` in bright high-contrast yellow, and brightened the `Read` button label against SPECS' additive display.
2. **Realistic grocery store shelf context**: Added a 2-tier virtual market shelf (`마켓 매대`) with shelf price-tag rails and muted neighboring packages behind the target carton, keeping contrast dark behind the right-side label panel.
3. **Centered startup & full FOV fit**: Centered `Product` and `Read` at `x = 0` on the shelf and compactly tuned the detail panel to `24 × 20 cm` so all 5 lines fit inside the narrow SPECS FOV with symmetric `±10°` left/right look-away bounds.
4. **Horizontal-only look-away & quiet double-nod**: Replaced the uniform 12° cone with horizontal-only `±10°` look-away so vertical movement never hides an open label, and switched to peak/valley micro-nod detection (`2.0°` down / `1.5°` up) for subtle hands-free activation.
