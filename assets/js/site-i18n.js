/* LIKHA 고객 사이트 — 한국어 / English 전환
   화면 코드는 한국어로 그대로 두고, English 모드일 때만 렌더된 글자를 사전으로 바꾼다.
   - 긴 문구(PHRASE)는 글자 덩어리 안에서 치환, 짧은 단어(EXACT)는 글자 덩어리 전체가 같을 때만 치환
   - 숫자+단위(원·일·회·개·편·년·점)는 규칙으로 변환
   - DB에서 온 서비스 제목·설명·크리에이터 소개는 건드리지 않음(어색한 반쪽 번역 방지)
   언어 선택은 브라우저에 저장(likha_lang). 기본은 한국어. */
(function () {
  const KEY = "likha_lang";
  let lang = "ko";
  try { lang = localStorage.getItem(KEY) === "en" ? "en" : "ko"; } catch (e) {}
  if (/[?&]lang=en\b/.test(location.search)) lang = "en";
  if (/[?&]lang=ko\b/.test(location.search)) lang = "ko";

  const PHRASE = {
    /* header · nav · footer */
    "LIKHA 마켓": "LIKHA Market", "맞춤 견적": "Custom quote", "기업 · 대행사": "Business · Agencies", "크리에이터 센터": "Creator Center",
    "전체 카테고리": "All categories", "숏폼 편집": "Short-form editing", "유튜브 롱폼": "YouTube long-form", "썸네일 · 디자인": "Thumbnails · Design",
    "모션그래픽": "Motion graphics", "자막 · 번역": "Subtitles · Translation",
    "릴스 · 쇼츠 · 틱톡 · 광고 숏폼": "Reels · Shorts · TikTok · Ad shorts", "브이로그 · 인터뷰 · 강의 · 리뷰": "Vlogs · Interviews · Lectures · Reviews",
    "썸네일 · 채널 아트 · 상세페이지": "Thumbnails · Channel art · Product pages", "로고 인트로 · 자막 템플릿 · 인포그래픽": "Logo intros · Caption templates · Infographics",
    "AI 광고 · 아바타 · 더빙": "AI ads · Avatars · Dubbing", "한국어 · 영어 · 다국어 SRT": "Korean · English · Multilingual SRT",
    "전체 서비스": "All services", "모든 카테고리 한 번에 보기": "Browse every category", "맞춤 견적 요청": "Request a custom quote",
    "원하는 작업을 올리고 제안 받기": "Post your job and get offers",
    "한국 PM이 검수하는 영상 편집 마켓. 필리핀 코어 크리에이터가 편집하고, LIKHA가 품질과 결제를 책임집니다.": "A video editing marketplace reviewed by Korean PMs. Core creators in the Philippines edit, and LIKHA takes responsibility for quality and payment.",
    "크리에이터 등록": "Become a creator", "고객지원": "Support", "공지사항": "Notices", "LIKHA 소개영상": "About LIKHA (video)",
    "자주 묻는 질문": "FAQ", "이용약관": "Terms of Service", "취소·환불 규정": "Cancellation & Refund Policy", "개인정보 처리방침": "Privacy Policy",
    "주문 조회": "Track order", "고객센터": "Customer center", "평일 10:00 ~ 19:00 (주말·공휴일 휴무": "Weekdays 10:00–19:00 KST (closed weekends & holidays",
    "LIKHA · 대표 강휘운": "LIKHA · CEO Kang Hwiun", "[상호]": "[Company name]",
    "정식 런칭 전 테스트 사이트입니다. 사업자 정보와 서비스 내용은 런칭할 때 확정해 표시합니다.": "This is a pre-launch test site. Business details and services will be finalized and shown at launch.",
    "LIKHA는 이 사이트에 등록된 모든 서비스의 판매 주체이며, 주문·결제·환불에 대한 책임을 집니다. 결제는 토스페이먼츠를 통해 처리됩니다.": "LIKHA is the seller of every service listed on this site and is responsible for orders, payments and refunds. Payments are processed by Toss Payments.",
    "찜한 서비스": "Saved services", "크리에이터": "Creators",

    /* home */
    "LIKHA 서비스": "LIKHA service", "LIKHA 크리에이터": "LIKHA creator", "PM 검수 포함": "PM review included", "PM 검수": "PM review", "더 보기 →": "See more →",
    "첫 서비스를 준비하고 있어요": "Our first services are on the way",
    "테스트를 통과한 크리에이터의 서비스가 PM 검수를 거쳐 순서대로 공개됩니다. 지금 바로 맡기고 싶다면 맞춤 견적으로 요청해 주세요. 담당 PM이 가격과 일정을 제안드립니다.": "Services from creators who passed our test go live one by one after PM review. If you need work done now, request a custom quote and a PM will propose a price and schedule.",
    "크리에이터로 등록하기": "Register as a creator", "CREATOR 모집 · LAUNCH EVENT": "NOW RECRUITING CREATORS · LAUNCH EVENT",
    "크리에이터를 모집합니다": "We're recruiting creators", "런칭 2개월 수수료 0%": "0% fees for the first 2 months", "이벤트 자세히 보기": "See event details",
    "LIKHA 영상 편집 마켓": "LIKHA video editing market", "한국 PM이 검수하는": "Reviewed by Korean PMs", "영상 편집, 더 저렴하게": "Video editing, for less",
    "필리핀 코어 크리에이터가 편집하고 한국 PM이 납품 전에 한 번 더 확인합니다. 숏폼부터 롱폼, 썸네일까지 한 곳에서.": "Core creators in the Philippines edit, and a Korean PM checks everything before delivery. Short-form, long-form and thumbnails in one place.",
    "서비스 둘러보기": "Browse services", "한국 PM 전수 검수": "Every delivery reviewed by a Korean PM", "모든 납품물은": "Every delivery is",
    "한국 PM이 먼저 확인합니다": "checked first by a Korean PM",
    "자막 오탈자, 음량, 비율, 요청 반영 여부를 체크리스트로 확인한 뒤 전달합니다.": "We check typos, audio levels, aspect ratio and your requests against a checklist before delivery.",
    "진행 방식 보기": "How it works", "원하는 작업을 올리면": "Post the job you need", "크리에이터가 제안합니다": "and creators send offers",
    "월 물량, 납기, 레퍼런스만 적어 주세요. 보통 2시간 안에 가격과 일정 제안이 도착합니다.": "Just tell us your monthly volume, deadline and references. Offers with price and schedule usually arrive within 2 hours.",
    "번 배너": "banner", "많이 찾는 키워드": "Popular keywords", "새로 등록된 서비스": "New services", "PM 검수를 통과해 공개된 서비스": "Services published after PM review",
    "이런 분들이 많이 맡겨요": "Popular with", "업종과 목적에 맞는 편집을 바로 찾아보세요": "Find editing that fits your industry and goals",
    "자막 오탈자, 음량, 비율, 요청 반영을 납품 전에 확인": "Typos, audio, aspect ratio and requests checked before delivery",
    "국내 외주보다 저렴": "Cheaper than local outsourcing", "필리핀 코어팀이 작업해 같은 품질을 더 낮은 비용으로": "Our core team in the Philippines delivers the same quality for less",
    "한국어로 요청": "Request in Korean", "한국어로 쓰면 PM이 크리에이터에게 전달": "Write in Korean and your PM briefs the creator",
    "안전 결제·세금계산서": "Secure payment · Tax invoices", "토스페이먼츠 결제, 구매 확정 전까지 환불 보장": "Paid via Toss Payments, refundable until you confirm the purchase",
    "주문부터 납품까지": "From order to delivery", "모든 주문은 PM 검수를 거칩니다": "Every order goes through PM review",
    "원하는 서비스가 없나요": "Can't find what you need", "맞춤 견적을 요청하면 크리에이터가 제안합니다": "Request a custom quote and creators will send offers",
    "유튜브 편집": "YouTube editing",

    /* category · search */
    "검색 결과": "Search results", "가격대": "Price range", "2일 이내 납품": "Delivered within 2 days", "결과 보기": "Show results",
    "추천순": "Recommended", "낮은 가격순": "Price: low to high", "높은 가격순": "Price: high to low",
    "PM 검수를 통과한 서비스가 곧 공개됩니다. 지금은 맞춤 견적으로 바로 요청하실 수 있어요.": "Services that pass PM review will be published soon. For now, you can request a custom quote.",
    "조건에 맞는 서비스가 없어요": "No services match your filters", "검색어나 필터를 바꾸거나 맞춤 견적을 요청해 보세요.": "Try different keywords or filters, or request a custom quote.",

    /* service detail */
    "VAT 포함": "VAT incl.", "작업일": "Turnaround", "수정 횟수": "Revisions", "총 결제금액": "Total", "구매하기": "Buy now", "문의하기": "Contact",
    "납품 전 한국 PM이 체크리스트로 검수하고, 구매 확정 전까지 환불이 가능합니다.": "A Korean PM reviews the work against a checklist before delivery, and you can get a refund until you confirm the purchase.",
    "PM 응대 시간": "PM hours", "평일 10:00 ~ 19:00": "Weekdays 10:00–19:00 KST", "문의 답변": "Reply time", "보통 2시간 이내": "Usually within 2 hours",
    "세금계산서": "Tax invoice", "발행 가능": "Available", "불러오는 중…": "Loading…", "첫 리뷰를 기다리는 서비스": "No reviews yet",
    "서비스 설명": "Description", "가격 정보": "Pricing", "포트폴리오": "Portfolio",
    "원본과 결과물은 LIKHA 클라우드로만 주고받습니다. 크리에이터 개인 기기에 저장하지 않습니다.": "Source files and deliverables are exchanged only through the LIKHA cloud and are never stored on creators' personal devices.",
    "납품 전 한국 PM이 체크리스트(요청 반영, 자막, 음량, 비율, 저작권 소재)로 검수합니다.": "Before delivery, a Korean PM checks your requests, subtitles, audio, aspect ratio and copyrighted material against a checklist.",
    "수정은 패키지에 적힌 횟수만큼 포함되며, 추가 수정은 옵션으로 구매할 수 있습니다.": "Revisions are included as listed in the package. Extra revisions can be bought as an add-on.",
    "이렇게 진행돼요": "How it works", "패키지 설명": "Package", "작업 기간": "Turnaround", "포함 사항": "Includes",
    "LIKHA 테스트 통과": "Passed the LIKHA test", "자주 묻는 질문 · 취소·환불 규정": "FAQ · Cancellation & refunds",
    "작업 시작 전 취소": "Cancel before work starts",
    "요구사항 제출 전에는 전액 환불됩니다. 결제 수단으로 즉시 취소 처리됩니다.": "Full refund before you submit your requirements, cancelled immediately to your payment method.",
    "작업 시작 후 취소": "Cancel after work starts",
    "진행 정도에 따라 남은 분량만큼 환불됩니다. 납품 후에는 수정 요청으로 해결하며, 구매 확정 후에는 환불되지 않습니다. 회사 귀책으로 납기를 지키지 못하면 전액 환불합니다.": "We refund the remaining portion based on progress. After delivery, issues are handled through revisions, and there are no refunds after you confirm the purchase. If we miss the deadline through our fault, you get a full refund.",
    "결과물 저작권은 누구에게 있나요": "Who owns the copyright to the result",
    "구매 확정 시점에 크리에이터 → LIKHA → 고객 순으로 저작재산권이 양도됩니다.": "When you confirm the purchase, copyright transfers from the creator to LIKHA to you.",
    "세금계산서를 받을 수 있나요": "Can I get a tax invoice",
    "결제 시 가상계좌를 선택하거나, 결제 후 주문 상세에서 사업자 정보를 등록하면 발행됩니다.": "Choose virtual account at checkout, or add your business details on the order page after paying.",
    "상품정보고시": "Product information", "서비스 제공자": "Provider", "LIKHA (판매·결제·환불 책임) / 작업": "LIKHA (seller, responsible for payment & refunds) / Work by",
    "인증·허가 사항": "Certifications", "해당 없음": "N/A", "이용 조건": "Terms of use",
    "결제 후 주문 화면에서 요구사항과 원본을 제출하면 작업이 시작됩니다. 작업일은 요구사항 제출일부터 계산합니다.": "Work starts once you submit your requirements and source files on the order page after paying. Turnaround is counted from the day you submit requirements.",
    "취소·환불 조건": "Cancellation & refunds",
    "요구사항 제출 전 전액 환불, 작업 중 진행 정도에 따라 부분 환불, 구매 확정 후 환불 불가. 회사 귀책 납기 지연 시 전액 환불.": "Full refund before requirements are submitted, partial refund based on progress during work, no refund after purchase confirmation. Full refund if we are late through our fault.",
    "취소·환불 방법": "How to cancel", "주문 상세의 취소 요청 또는 고객센터 문의": "Request cancellation on the order page or contact customer support",
    "소비자 상담 전화": "Customer phone", "010-8357-7917 (평일 10:00~19:00": "010-8357-7917 (weekdays 10:00–19:00 KST",
    "리뷰를 불러오는 중…": "Loading reviews…", "아직 리뷰가 없어요": "No reviews yet",
    "구매 확정 후 고객이 남긴 리뷰만 이곳에 표시됩니다.": "Only reviews left by customers after confirming their purchase appear here.",
    "찜 목록은 이 기기의 브라우저에 저장됩니다.": "Your saved list is stored in this browser.", "찜한 서비스가 없어요": "No saved services yet",
    "마음에 드는 서비스의 하트를 눌러 모아 보세요.": "Tap the heart on services you like to save them here.", "님의 서비스": "'s services",
    "최근 본 서비스": "Recently viewed",

    /* checkout · order */
    "주문 · 결제": "Order · Payment", "1 주문 확인": "1 Review order", "2 결제": "2 Payment", "3 요구사항 제출": "3 Submit requirements",
    "주문 서비스": "Service", "· 작업": "· Turnaround", "일 · 수정": " days · Revisions", "주문자 정보": "Your details", "휴대폰": "Mobile", "이메일": "Email",
    "사업자등록번호": "Business reg. no.", "세금계산서, 선택": "for tax invoice, optional", "이름, 휴대폰, 이메일을 입력해 주세요.": "Please enter your name, mobile and email.",
    "결제 수단": "Payment method", "결제 수단을 불러오는 중…": "Loading payment methods…", "결제 금액": "Amount", "패키지 ×": "Package ×", "쿠폰 할인": "Coupon discount",
    "결제하기": "Pay now", "토스페이먼츠 안전결제 · 카드 정보는 LIKHA에 저장되지 않습니다": "Secure payment by Toss Payments · LIKHA never stores your card details",
    "결제 후 요구사항을 제출하면 작업이 시작됩니다. 요구사항 제출 전에는 전액 환불됩니다.": "Work starts when you submit your requirements after paying. Full refund before you submit them.",
    "토스페이먼츠 테스트 결제위젯이 연결되어 있습니다. 실제 결제는 일어나지 않습니다.": "The Toss Payments test widget is connected. No real payment will be made.",
    "미리보기 환경에서는 결제위젯 대신 같은 구성의 테스트 화면이 표시됩니다. 배포 후에는 토스페이먼츠 결제창이 열립니다.": "In preview, a test screen is shown instead of the payment widget. After launch, the Toss Payments window opens.",
    "주문번호": "Order no.", "요구사항 제출": "Submit requirements",
    "결제가 완료됐어요. 원본과 요청사항을 제출하면 크리에이터가 바로 작업을 시작합니다.": "Payment complete. Submit your source files and requests and the creator will start right away.",
    "요청사항": "Requests", "원본 · 레퍼런스 파일 업로드": "Upload source & reference files", "영상, 이미지, 문서 · 대용량은 클라우드 링크로": "Video, images, documents · use a cloud link for large files",
    "요청사항을 적어 주세요.": "Please describe your requests.", "요구사항 제출하기": "Submit requirements",
    "이 결제 수단으로 환불됐어요. 카드사·은행에 따라 3~7영업일 걸릴 수 있어요.": "Refunded to this payment method. It may take 3–7 business days depending on your card issuer or bank.",
    "결제 수단으로 환불 처리됐어요.": "Refunded to your payment method.", "PM이 요청을 확인하고 있어요": "Your PM is reviewing your request",
    "제출하신 요구사항을 한국 PM이 검토해 영어 브리프로 정리한 뒤 크리에이터에게 배정합니다. 보통 영업시간 기준 2시간 안에 작업이 시작돼요. 추가 전달 사항은 오른쪽 메시지로 남겨 주세요.": "A Korean PM reviews your requirements, writes an English brief and assigns a creator. Work usually starts within 2 business hours. Leave any extra notes in the messages on the right.",
    "크리에이터가 작업 중이에요": "Your creator is working on it", "님이 편집하고 있어요.": " is editing.", "회차 반영 중": "revision in progress",
    "데모: 다음 단계로": "Demo: next step", "한국 PM이 검수 중이에요": "A Korean PM is reviewing", "요청사항 반영": "Requests applied",
    "자막 오탈자·맞춤법": "Subtitle typos & spelling", "음량·BGM 밸런스": "Audio & BGM balance", "화면 비율·해상도": "Aspect ratio & resolution",
    "원본 노출·저작권 소재": "Source exposure & copyrighted material", "데모: 검수 완료": "Demo: review complete", "결과물이 도착했어요": "Your delivery is here",
    "PM 검수 완료": "PM review complete", "결과물 링크는 메시지로 전달됩니다. 보이지 않으면 PM에게 문의해 주세요.": "The delivery link is sent in the messages. If you don't see it, ask your PM.",
    "_최종본_v": "_final_v", "PM 검수 완료 · 예시 파일": "PM review complete · sample file", "구매 확정 · 리뷰 완료": "Purchase confirmed · review posted", "구매 확정": "Confirm purchase",
    "수정 요청 (남은": "Request revision (remaining", "수정할 내용": "What should change", "수정 요청 보내기": "Send revision request",
    "납품 후 7일 안에 확정하지 않으면 자동으로 구매 확정됩니다.": "If you don't confirm within 7 days of delivery, the purchase is confirmed automatically.",
    "리뷰 작성": "Write a review", "리뷰는 다른 고객이 크리에이터를 고를 때 큰 도움이 돼요.": "Reviews help other customers choose a creator.",
    "리뷰 등록": "Post review", "← 내 주문": "← My orders", "결제 ·": "Paid ·", "주문 정보": "Order details", "결제금액": "Amount paid",
    "크리에이터와 PM이 함께 보는 대화방입니다. 한국어로 쓰셔도 돼요.": "A chat shared by your creator and PM. Feel free to write in Korean or English.",

    /* request wizard */
    "어떤 작업이 필요하세요": "What do you need", "분량은 어느 정도인가요": "How much work is it", "1회성 작업": "One-off job", "한 번만 맡겨볼게요": "Just trying once",
    "월 10~30편": "10–30 videos/month", "매달 꾸준히": "Steady every month", "월 30~100편": "30–100 videos/month", "채널 여러 개": "Several channels",
    "월 100편 이상": "100+ videos/month", "대행사·프로덕션": "Agency · Production", "원하는 납기는요": "When do you need it", "3일 이내": "Within 3 days",
    "급해요": "Urgent", "1주 이내": "Within 1 week", "2주 이내": "Within 2 weeks", "협의 가능": "Flexible", "품질이 우선": "Quality first",
    "예산은 어느 정도로 생각하세요": "What's your budget", "30만 원 이하": "Under ₩300,000", "30~100만 원": "₩300,000–1,000,000", "100~300만 원": "₩1,000,000–3,000,000",
    "300만 원 이상": "Over ₩3,000,000", "잘 모르겠어요": "Not sure", "제안을 받아볼게요": "I'd like offers", "작업을 설명해 주세요": "Describe the job",
    "요청 제목": "Title", "상세 내용": "Details", "연락처": "Contact", "제목, 상세 내용, 연락처를 입력해 주세요.": "Please enter a title, details and contact info.",
    "5개 질문에 답하면 크리에이터가 가격과 일정을 제안합니다. 보통 2시간 안에 도착해요.": "Answer 5 questions and creators will propose a price and schedule, usually within 2 hours.",
    "견적 요청을 접수했어요.": "Your quote request has been received.",
    "담당 PM이 확인 후 보통 2시간 안에(영업시간 기준) 연락처로 제안을 드립니다. 로그인 상태라면 사이트 알림으로도 알려드려요.": "Your PM will review it and usually send an offer to your contact within 2 business hours. If you're signed in, you'll also get a site notification.",
    "기다리는 동안 서비스 둘러보기": "Browse services while you wait", "바로 구매 가능한 패키지": "Packages you can buy now", "진행 방식 · 수정 · 환불": "Process · Revisions · Refunds",
    "새 요청 작성": "New request",
    "요청 내용 확인했어요. 비슷한 채널을 여러 번 작업해 봐서 톤을 빨리 맞출 수 있습니다. 첫 편은 시안으로 먼저 보여드릴게요.": "Got your request. I've worked on similar channels many times, so I can match the tone quickly. I'll show you the first one as a draft.",
    "분량이 많으면 템플릿을 먼저 만들어 두고 진행하는 게 효율적이에요. 그 방식으로 일정 잡아 제안드립니다.": "For large volumes it's more efficient to build a template first. I'll propose a schedule that way.",
    "레퍼런스 톤 기준으로 가격 책정했어요. 급하시면 빠른 납품 옵션도 가능합니다.": "I priced this based on your reference style. Rush delivery is available if you're in a hurry.",
    "견적 요청을 올렸어요.": "Your quote request is posted.",
    "요청에 제안이 도착하면 알림톡과 이메일로 알려드립니다. 아래는 예시 제안입니다.": "We'll notify you by message and email when offers arrive. Below are sample offers.",
    "도착한 제안": "Offers received", "· 평점": "· Rating", "· 응답": "· Replies in", "제안 수락하고 결제": "Accept offer and pay", "프로필 보기": "View profile",
    "쇼츠 3편 (DELUXE": "3 Shorts (DELUXE", "썸네일 3종": "3 thumbnails", "쇼츠 5편": "5 Shorts", "릴스 10편 묶음": "10-Reel bundle", "쇼츠 1편": "1 Short",

    /* legal */
    "제1조 (목적": "Article 1 (Purpose", "이 약관은": "These terms are set by",
    "제2조 (판매 주체": "Article 2 (Seller", "서비스에 등록된 모든 상품은 회사가 판매하며, 크리에이터는 회사와 계약한 작업자입니다. 주문, 결제, 환불의 책임은 회사에 있습니다.": "All products listed on the Service are sold by the Company. Creators are contractors of the Company. The Company is responsible for orders, payments and refunds.",
    "제3조 (주문과 진행": "Article 3 (Orders and process", "이용자는 상품의 패키지와 옵션을 선택해 결제합니다.": "Users choose a package and options and pay.",
    "요구사항을 제출하면 작업이 시작되고, 한국 PM의 검수를 거쳐 납품됩니다.": "Work starts once requirements are submitted and is delivered after review by a Korean PM.",
    "이용자는 납품 후 7일 안에 구매 확정 또는 수정 요청을 할 수 있으며, 기간이 지나면 자동으로 구매 확정됩니다.": "Users may confirm the purchase or request revisions within 7 days of delivery; after that, the purchase is confirmed automatically.",
    "제4조 (저작권": "Article 4 (Copyright",
    "결과물의 저작재산권은 구매 확정 시점에 크리에이터에서 회사를 거쳐 이용자에게 양도됩니다. 회사는 이용자의 동의 없이 결과물을 홍보에 사용하지 않습니다.": "Copyright in the deliverables transfers from the creator through the Company to the user when the purchase is confirmed. The Company will not use deliverables for promotion without the user's consent.",
    "제5조 (원본 관리": "Article 5 (Source files", "이용자가 제공한 원본은 회사 클라우드에서만 보관하며, 구매 확정 후 90일이 지나면 삭제합니다.": "Source files provided by users are kept only in the Company cloud and deleted 90 days after purchase confirmation.",
    "취소 및 환불 규정": "Cancellation and refund policy", "요구사항 제출 전": "Before requirements are submitted",
    "결제 후 요구사항을 제출하지 않았다면 전액 환불합니다. 결제 수단으로 즉시 취소됩니다.": "If you haven't submitted requirements after paying, you get a full refund, cancelled immediately to your payment method.",
    "작업 시작 후": "After work starts", "작업 중 취소하면 진행 정도를 확인해 남은 분량만큼 환불합니다.": "If you cancel during work, we check progress and refund the remaining portion.",
    "납품 후에는 수정 요청으로 해결하며, 구매 확정 후에는 환불되지 않습니다.": "After delivery, issues are handled through revisions. There are no refunds after purchase confirmation.",
    "회사의 귀책으로 납기를 지키지 못하면 전액 환불합니다.": "If we miss the deadline through our fault, you get a full refund.",
    "환불 방법과 기간": "Refund method and timing",
    "카드·간편결제는 결제 취소로, 계좌이체·가상계좌는 이용자 명의 계좌로 영업일 3~5일 안에 환불합니다.": "Card and easy-pay payments are refunded by cancellation; bank transfers and virtual accounts are refunded to your account within 3–5 business days.",
    "수집 항목": "Data collected",
    "이름, 연락처, 이메일, 사업자등록번호(선택), 주문·결제 기록. 카드 정보는 토스페이먼츠가 직접 처리하며 회사는 저장하지 않습니다.": "Name, phone, email, business registration number (optional), and order and payment records. Card details are processed directly by Toss Payments and are not stored by the Company.",
    "이용 목적": "Purpose", "주문 처리와 납품, 결제와 세금계산서 발행, 고객 상담, 서비스 안내.": "Processing and delivering orders, payments and tax invoices, customer support, and service notices.",
    "보관 기간": "Retention",
    "탈퇴 시 지체 없이 파기합니다. 단, 전자상거래법에 따라 계약·결제 기록은 5년, 상담 기록은 3년 보관합니다.": "Deleted without delay when you leave, except that contract and payment records are kept for 5 years and support records for 3 years as required by Korean e-commerce law.",
    "국외 처리": "Processing abroad",
    "편집을 위해 원본 영상이 필리핀 소재 크리에이터에게 회사 클라우드를 통해 제공됩니다. 크리에이터는 회사와 비밀유지 계약을 맺습니다.": "For editing, source videos are provided to creators in the Philippines through the Company cloud. Creators sign confidentiality agreements with the Company.",
    "개인정보 보호책임자": "Privacy officer", "이철우 · yko0107@gmail.com": "Lee Chelwoo · yko0107@gmail.com",
    "초안입니다. 게시 전에 법률 검토가 필요합니다. 시행일": "Draft. Legal review required before publication. Effective date", "[시행일]": "[Effective date]",
    "등록된 공지가 없습니다.": "No notices yet.", "← 공지사항 목록": "← All notices",

    /* FAQ */
    "주문하면 누가 작업하나요": "Who works on my order",
    "LIKHA 테스트를 통과한 필리핀 코어팀 크리에이터가 작업하고, 한국 PM이 납품 전에 검수합니다. 크리에이터 프로필에서 경력과 작업 분야를 볼 수 있어요.": "A core-team creator in the Philippines who passed the LIKHA test does the work, and a Korean PM reviews it before delivery. You can see their experience and specialties on their profile.",
    "한국어로 요청해도 되나요": "Can I make requests in Korean",
    "네. 요청사항은 한국어로 적어 주세요. PM이 크리에이터에게 전달하고, 메시지도 PM이 함께 봅니다.": "Yes. Write your requests in Korean or English. Your PM briefs the creator and also follows the messages.",
    "원본 영상은 어떻게 보내나요": "How do I send source videos",
    "결제 후 주문 화면의 요구사항 제출에서 업로드합니다. 대용량은 드라이브 링크로 보내 주셔도 됩니다. 원본은 LIKHA 클라우드에서만 관리됩니다.": "Upload them under 'Submit requirements' on the order page after paying. For large files, a drive link is fine. Source files are kept only in the LIKHA cloud.",
    "수정은 몇 번까지 되나요": "How many revisions do I get", "패키지에 적힌 횟수만큼 포함되며, 추가 수정은 옵션으로 구매할 수 있습니다.": "As many as the package lists. Extra revisions can be bought as an add-on.",
    "환불은 어떻게 되나요": "How do refunds work",
    "요구사항 제출 전에는 전액 환불, 작업 중에는 진행 정도에 따라 환불, 구매 확정 후에는 환불되지 않습니다. 회사 귀책으로 납기를 못 지키면 전액 환불합니다.": "Full refund before requirements are submitted, partial refund based on progress during work, and no refund after purchase confirmation. Full refund if we miss the deadline through our fault.",
    "세금계산서가 필요해요.": "I need a tax invoice.", "결제 수단에서 가상계좌를 선택하거나, 결제 후 주문 상세에서 사업자 정보를 등록하면 발행됩니다.": "Choose virtual account as the payment method, or add your business details on the order page after paying.",
    "구매 확정 시점에 고객에게 양도됩니다. LIKHA는 동의 없이 결과물을 홍보에 쓰지 않습니다.": "It transfers to you when you confirm the purchase. LIKHA never uses deliverables for promotion without consent.",
    "월 단위로 꾸준히 맡길 수 있나요": "Can I order steadily every month",
    "묶음 상품(예: 릴스 10편)을 주문하거나 맞춤 견적으로 월 물량을 요청하면 전담 크리에이터를 배정해 드립니다.": "Order a bundle (e.g. 10 Reels) or request your monthly volume through a custom quote, and we'll assign a dedicated creator.",
    "더 궁금한 점은 고객센터 010-8357-7917 (평일 10:00~19:00) 또는 yko0107@gmail.com 으로 문의해 주세요.": "For other questions, contact us at 010-8357-7917 (weekdays 10:00–19:00 KST) or yko0107@gmail.com.",

    /* business */
    "월 100편 이상도": "100+ videos a month?", "전담 팀이 맡습니다": "A dedicated team handles it",
    "프로덕션, 광고대행사, 숏폼 대행사, 다점포 브랜드를 위한 팀 단위 계약. 전담 PM과 크리에이터 팀을 배정하고 화이트라벨로 납품합니다.": "Team contracts for production houses, ad agencies, short-form agencies and multi-store brands. We assign a dedicated PM and creator team and deliver white-label.",
    "견적 요청": "Request a quote", "서비스 보기": "View services", "전담 PM + 크리에이터 팀": "Dedicated PM + creator team",
    "월 물량에 맞춰 팀을 고정 배정합니다. 톤이 흔들리지 않아요.": "A fixed team sized to your monthly volume, so the style stays consistent.",
    "화이트라벨 납품": "White-label delivery", "귀사 이름으로 최종 고객에게 납품할 수 있습니다.": "Deliver to your clients under your own brand.",
    "월 정산 · 세금계산서": "Monthly billing · Tax invoices", "건별 결제 대신 월 단위 정산과 세금계산서 발행.": "Monthly settlement and tax invoices instead of paying per order.",
    "이렇게 진행됩니다": "How it works", "월 물량을 알려 주세요": "Tell us your monthly volume", "2시간 안에 팀 구성과 견적을 제안합니다": "We propose a team and quote within 2 hours",
    "크리에이터 둘러보기": "Browse creators", "코어팀 프로필과 작업 이력": "Core team profiles and work history",

    /* login · toasts */
    "처음이면 자동으로 가입돼요. 3초 만에 시작하고 주문을 이어가세요.": "New here? You'll be signed up automatically. Get started in seconds and continue your order.",
    "Google로 시작하기": "Continue with Google", "또는 이메일로 로그인·회원가입": "or sign in / sign up with email", "이메일로 로그인 링크 받기": "Email me a sign-in link",
    "계속하면": "By continuing, you agree to the", "에 동의하는 것입니다.": ".", "님에게 문의": "— send a message", "문의 보내기": "Send message", "평균 응답": "Avg. reply",
    "맨 위로": "Back to top",
    "주문 감사합니다. 요구사항을 제출해 주시면 바로 크리에이터를 배정할게요.": "Thanks for your order. Submit your requirements and we'll assign a creator right away.",
    "찜한 서비스에 담았어요": "Saved", "찜을 해제했어요": "Removed from saved", "링크를 복사했어요": "Link copied", "로그인 링크를": "We sent a sign-in link to",
    "로 보냈어요. 메일을 확인해 주세요.": ". Please check your email.", "로그인 실패": "Sign-in failed", "로그인했어요": "Signed in", "로그아웃했어요": "Signed out",
    "문의를 보냈어요. 보통 1시간 안에 답이 와요": "Message sent. You'll usually hear back within an hour", "사용할 수 없는 쿠폰이에요": "This coupon can't be used",
    "쿠폰이 적용됐어요": "Coupon applied", "결제 진행 중…": "Processing payment…", "주문 생성 실패": "Couldn't create the order", "결제가 완료됐어요 (테스트": "Payment complete (test",
    "결제에 실패했어요. 다시 시도해 주세요.": "Payment failed. Please try again.", "요구사항을 제출했어요": "Requirements submitted", "작업 시작할게요!": "starting now!",
    "수정 요청을 보냈어요": "Revision request sent", "구매 확정했어요": "Purchase confirmed", "하나를 골라 주세요": "Please choose one", "접수 실패": "Couldn't submit",
    "견적 요청을 접수했어요": "Quote request received", "견적 요청을 올렸어요": "Quote request posted", "납품 7일 경과로 자동 구매 확정됐어요": "Automatically confirmed 7 days after delivery",
    "원이 환불됐어요": " KRW refunded", "결제가 확인됐어요": "Payment confirmed", "새 메시지": "New message", "결제 확인에 실패했어요": "Couldn't verify the payment",
    "잠시 후 다시 시도해 주세요. (메일 발송 횟수 제한)": "Please try again shortly. (email sending limit)",
    "이 이메일로는 지금 로그인 메일을 보낼 수 없어요. Google 로그인을 이용해 주세요.": "We can't send a sign-in email to this address right now. Please use Google sign-in.",

    /* payment widget */
    "필수 약관에 동의해 주세요.": "Please agree to the required terms.", "카드사를 선택해 주세요.": "Please choose a card issuer.", "결제수단": "Payment method",
    "토스페이": "Toss Pay", "네이버페이": "Naver Pay", "카카오페이": "Kakao Pay", "카카오뱅크": "KakaoBank", "토스뱅크": "Toss Bank", "전체 동의": "Agree to all",
    "[필수] 전자금융거래 이용약관": "[Required] Electronic financial transaction terms", "[필수] 개인정보 수집 및 이용 동의": "[Required] Consent to collection and use of personal data",
    "[필수] 개인정보 제3자 제공 동의 (토스페이먼츠, 카드사": "[Required] Consent to sharing personal data with third parties (Toss Payments, card issuer",
    "일시불": "Pay in full", "3개월 (무이자": "3 months (interest-free", "2개월": "2 months", "6개월": "6 months",
    "가상계좌가 발급되며 입금이 확인되면 주문이 시작됩니다. 사업자는 세금계산서를 신청할 수 있어요.": "A virtual account is issued and your order starts once the deposit is confirmed. Businesses can request a tax invoice.",
    "은행 앱으로 바로 이체합니다. 공동인증서 없이 간편 인증으로 진행돼요.": "Transfer directly in your bank app with simple authentication.",
    "통신사 소액결제. 월 한도 안에서 결제됩니다.": "Carrier billing, within your monthly limit.", "간편결제 앱에서 결제를 승인하면 바로 완료됩니다.": "Approve in your easy-pay app and you're done.",

    /* notices */
    "크리에이터 모집 · 런칭 기념 2개월 수수료 0%": "Recruiting creators · 0% fees for 2 months to celebrate launch",
    "LIKHA가 함께할 필리핀 영상 편집자와 디자이너를 모집합니다. 런칭을 기념해 오픈 후 2개월 동안 크리에이터에게 플랫폼 수수료를 받지 않습니다.": "LIKHA is recruiting video editors and designers in the Philippines. To celebrate our launch, creators pay no platform fees for the first 2 months.",
    "이벤트 내용": "Event details", "기간: 2026년 12월 3일 ~ 2027년 2월 2일 (런칭일부터 2개월": "Period: Dec 3, 2026 – Feb 2, 2027 (2 months from launch",
    "대상: 기간 안에 LIKHA 크리에이터로 등록하고 작업을 완료한 모든 크리에이터": "Who: every creator who registers with LIKHA and completes work during the period",
    "혜택: 작업비에서 플랫폼 수수료 0%, 작업비 전액 지급": "Benefit: 0% platform fee, full fee paid out", "지급: GCash 또는 은행 계좌, 정해진 정산일에 지급": "Payout: GCash or bank account on scheduled payout dates",
    "모집 분야": "Open roles", "숏폼(릴스·쇼츠·틱톡) 편집": "Short-form (Reels, Shorts, TikTok) editing", "유튜브 롱폼 편집": "YouTube long-form editing",
    "썸네일·배너 디자인, 모션그래픽": "Thumbnail & banner design, motion graphics", "지원 방법": "How to apply",
    "크리에이터 등록 페이지에서 지원서와 포트폴리오 링크를 제출해 주세요.": "Submit your application and portfolio link on the creator registration page.",
    "포트폴리오 검토 후 통과한 분께 짧은 유료 테스트를 안내드립니다.": "If your portfolio passes review, we'll invite you to a short paid test.",
    "지원비·등록비는 어떤 경우에도 받지 않습니다.": "We never charge application or registration fees.", "크리에이터 지원하기": "Apply as a creator",
    "LIKHA 서비스를 시작합니다": "LIKHA is now open", "한국 PM이 검수하는 영상 편집 마켓 LIKHA가 문을 열었습니다.": "LIKHA, the video editing market reviewed by Korean PMs, is now open.",
    "숏폼, 유튜브 롱폼, 썸네일·디자인, 모션그래픽, AI 영상, 자막·번역까지 필요한 작업을 골라 바로 주문하거나, 맞춤 견적으로 월 물량을 요청할 수 있습니다.": "Order short-form, YouTube long-form, thumbnails and design, motion graphics, AI video, and subtitles and translation right away, or request monthly volume through a custom quote.",
    "서비스 선택 후 토스페이먼츠로 결제": "Choose a service and pay with Toss Payments", "주문 화면에서 원본과 요청사항 제출": "Submit source files and requests on the order page",
    "필리핀 코어 크리에이터가 편집": "A core creator in the Philippines edits", "한국 PM이 납품 전에 검수 후 전달": "A Korean PM reviews before delivery",
    "문의는 고객센터(평일 10:00~19:00)로 연락 주세요.": "For questions, contact customer support (weekdays 10:00–19:00 KST).",

    /* promo popup */
    "소리 켜기": "Sound on", "소리 끄기": "Sound off", "다시 보기": "Replay", "오늘 하루 보지 않기": "Don't show again today",


    /* 추가분 */
    "(이하 \"회사\")가 운영하는 LIKHA(이하 \"서비스\")에서 회사가 판매하는 영상 편집·디자인 용역의 이용 조건을 정합니다.": " (the \"Company\") and govern the video editing and design services the Company sells on LIKHA (the \"Service\").",
    "결제할 서비스가 없어요": "Nothing to check out", "서비스를 고른 뒤 구매하기를 눌러 주세요.": "Choose a service and press Buy now.",
    "로그인이 필요해요": "Please sign in", "주문 내역은 로그인 후 볼 수 있어요.": "Sign in to see your orders.", "아직 주문이 없어요": "No orders yet",
    "마음에 드는 서비스를 골라 첫 주문을 해 보세요.": "Pick a service you like and place your first order.", "페이지를 찾을 수 없어요": "Page not found",
    "주소가 바뀌었거나 없는 페이지예요.": "The address may have changed or the page doesn't exist.", "홈으로": "Go home",
    "쇼핑몰 · 스마트스토어": "Online stores · Smart Store", "상품 릴스, 상세 영상, 리뷰 숏폼": "Product reels, detail videos, review shorts",
    "병원 · 전문직 채널": "Clinics · Professional channels", "원장님 인터뷰, 정보형 롱폼, 쇼츠 재가공": "Doctor interviews, informative long-form, repurposed shorts",
    "학원 · 온라인 강의": "Academies · Online courses", "강의 편집, 자막, 하이라이트 클립": "Lecture editing, subtitles, highlight clips",
    "유튜버 · 1인 크리에이터": "YouTubers · Solo creators", "롱폼 편집, 썸네일, 채널 인트로": "Long-form editing, thumbnails, channel intros",
    "기업 홍보 · 브랜드": "Corporate · Brands", "모션그래픽, 제품 소개, AI 광고": "Motion graphics, product intros, AI ads",
    "대행사 · 프로덕션": "Agencies · Production houses", "월 정기 물량, 화이트라벨 납품": "Monthly volume, white-label delivery",
    "최근 본 서비스": "Recently viewed", "다시 보고 싶은 서비스를 이어서 확인하세요": "Pick up where you left off",
    "검수를 마치고 결과물을 올렸어요. 확인 후 구매 확정 또는 수정 요청을 해 주세요.": "Review is done and the delivery is uploaded. Please confirm the purchase or request a revision.",
    "견적 요청 올리기": "Post quote request", "결과물 확인, 수정 요청": "Check delivery, request revisions", "납품·확정": "Delivery · Confirm",
    "가상계좌": "Virtual account", "계좌이체": "Bank transfer", "신용·체크카드": "Credit / debit card", "토스페이먼츠 안전결제": "Toss Payments secure checkout", "테스트 결제": "Test payment",
    "검색어 지우기": "Clear search", "링크 복사": "Copy link", "만족합니다.": "Satisfied.", "매일 올리는 채널을 위한 서비스": "For channels that post every day",
    "메시지 입력": "Type a message", "배정된 크리에이터가 편집하고 있어요.": "Your assigned creator is editing.", "부분 환불": "Partial refund", "비슷한 서비스": "Similar services",
    "서비스 검색": "Search services", "소량으로 톤과 검수 기준 맞추기": "Align tone and review criteria on a small batch",
    "숏폼 · AI 영상": "Short-form · AI video", "썸네일 · 모션그래픽": "Thumbnails · Motion graphics", "유튜브 롱폼 · 자막": "YouTube long-form · Subtitles",
    "숏폼·유튜브 롱폼·썸네일·모션그래픽·AI 영상. 필리핀 코어 크리에이터가 편집하고 한국 PM이 납품 전 검수합니다.": "Short-form, YouTube long-form, thumbnails, motion graphics and AI video. Core creators in the Philippines edit and Korean PMs review before delivery.",
    "한국 PM이 검수하는 영상 편집 마켓. 숏폼, 유튜브 롱폼, 썸네일, 모션그래픽, AI 영상을 필리핀 코어 크리에이터가 더 저렴하게.": "A video editing market reviewed by Korean PMs. Short-form, YouTube long-form, thumbnails, motion graphics and AI video by core creators in the Philippines, for less.",
    "LIKHA — 한국 PM이 검수하는 영상 편집 마켓": "LIKHA — Video editing reviewed by Korean PMs", "LIKHA 소개 영상": "About LIKHA (video)", "LIKHA 홈": "LIKHA home",
    "수량 늘리기": "Increase quantity", "수량 줄이기": "Decrease quantity", "어떤 편집이 필요하세요? 예: 쇼츠, 썸네일, 인트로": "What do you need edited? e.g. Shorts, thumbnails, intros",
    "어떤 편집이 필요하세요": "What do you need edited", "업로드까지 한 번에": "Ready to upload",
    "예: 0:12 자막 색을 흰색으로, 마지막 컷 2초 줄이기": "e.g. make the caption at 0:12 white, trim the last cut by 2 seconds",
    "예: 첫 3초에 제품 클로즈업, 자막은 노란 박스 스타일, BGM은 밝게. 참고 영상 링크도 적어 주세요.": "e.g. product close-up in the first 3 seconds, yellow box captions, upbeat BGM. Please add reference video links too.",
    "예: 피부과 채널 쇼츠 월 20편": "e.g. 20 Shorts a month for a dermatology channel", "원본 분량, 납기, 원하는 스타일을 적어 주세요": "Tell us the footage length, deadline and style you want",
    "원본·레퍼런스 업로드": "Upload source & references", "원본과 요청사항 업로드": "Upload source & requests", "월 물량·콘텐츠 종류·레퍼런스": "Monthly volume · content type · references",
    "월 운영": "Monthly operation", "이 키워드는 어떠세요": "Try these keywords", "작업은 어땠나요": "How was the work", "전담 PM + 크리에이터 팀 확정": "Dedicated PM + creator team confirmed",
    "주간 리포트, 월 정산": "Weekly reports, monthly billing", "주문 취소": "Cancel order", "주요 메뉴": "Main menu", "하단 메뉴": "Bottom menu", "찜하기": "Save",
    "채널 링크, 참고 영상, 원하는 스타일, 원본 분량을 적어 주세요": "Share your channel link, reference videos, preferred style and footage length",
    "최근 검색어": "Recent searches", "전체 삭제": "Clear all", "추가 옵션": "Add-ons", "쿠폰 코드 (예: WELCOME10": "Coupon code (e.g. WELCOME10",
    "크리에이터 작업": "Creator work", "크리에이터가 편집": "Creator edits", "클릭률과 완성도를 올리는 디자인": "Design that lifts click-through and polish",
    "팀 배정": "Team assigned", "파일럿 1주": "1-week pilot", "편집본이 도착해 검수를 시작했어요.": "The edit has arrived and review has started.",
    "한국 PM 체크리스트": "Korean PM checklist", "한국 PM이 체크리스트로 확인": "A Korean PM checks it against a checklist", "확인 후 구매 확정": "Check and confirm",
    "확정 후 리뷰 작성": "Review after confirming", "환불 완료": "Refunded", "회차 반영 중)": "revision in progress)", "예상 납품일은": "Expected delivery:",
    "데모: 어떤 버튼을 눌러도 로그인됩니다.": "Demo: any button signs you in.", "Got it! I'll start editing now. 작업 시작할게요!": "Got it! I'll start editing now.",
    "PM 관리": "PM managed", "세금계산서, 선택": "for tax invoice, optional", "부분 환불 ": "Partial refund ",

    /* categories (data.js) */
    "릴스 · 쇼츠 · 틱톡": "Reels · Shorts · TikTok", "릴스·쇼츠": "Reels & Shorts", "광고 숏폼": "Ad shorts", "롱폼 → 숏폼 분할": "Long-form → shorts",
    "컷편집 · 자막 · 색보정": "Cutting · Subtitles · Color", "인터뷰·토크": "Interviews & talks", "강의·교육": "Lectures & education", "리뷰·언박싱": "Reviews & unboxing",
    "썸네일 · 배너 · 상세페이지": "Thumbnails · Banners · Product pages", "유튜브 썸네일": "YouTube thumbnails", "채널 아트": "Channel art", "SNS 배너": "Social banners",
    "상세페이지": "Product pages", "인트로 · 타이틀 · 인포그래픽": "Intros · Titles · Infographics", "로고 인트로": "Logo intros", "자막 템플릿": "Caption templates",
    "인포그래픽": "Infographics", "3D 모션": "3D motion", "AI 광고 · 아바타 · 이미지": "AI ads · Avatars · Images", "AI 광고 숏폼": "AI ad shorts", "AI 아바타": "AI avatars",
    "AI 이미지·컷": "AI images & cuts", "AI 더빙": "AI dubbing", "한↔영 · SRT 파일": "KO↔EN · SRT files", "한국어 자막": "Korean subtitles", "영어 번역 자막": "English subtitles",
    "SRT·VTT 납품": "SRT/VTT delivery", "결제 완료": "Paid", "작업 중": "In progress"
  };

  /* 글자 덩어리 전체가 이것과 같을 때만 바꾸는 짧은 단어 */
  const EXACT = {
    "정렬": "Sort", "편집": "Editing", "결제": "Payment", "소개": "About", "회원": "Member", "최대": "Max", "최소": "Min", "옵션 ·": "Add-on ·", "· 옵션": "· Add-ons", "토스페이먼츠": "Toss Payments", "나": "Me", "홍길동": "Jane Doe", "김지은": "Jane Doe",
    "서비스": "Services", "홈": "Home", "카테고리": "Categories", "내 주문": "My orders", "릴스": "Reels", "쇼츠": "Shorts", "썸네일": "Thumbnails", "자막": "Subtitles",
    "인트로": "Intros", "AI 영상": "AI video", "전체": "All", "적용": "Apply", "납기": "Delivery", "필터": "Filters", "수량": "Quantity", "찜": "Save", "공유": "Share",
    "이미지": "Images", "리뷰": "Reviews", "가격": "Price", "이름": "Name", "전송": "Send", "이전": "Back", "검색": "Search", "보기": "View", "할부": "Installments",
    "안내": "Notice", "이벤트": "Event", "작업": "Work", "주문": "Order", "파일": "File", "완료": "Done", "메시지": "Messages", "로그인": "Sign in", "로그아웃": "Sign out",
    "수정 요청": "Revision request", "납품": "Delivered", "외": "and", "과": "and", "회사": "the Company", "이하": "hereinafter", "브이로그": "Vlogs", "틱톡": "TikTok",
    "다국어": "Multilingual", "신한": "Shinhan", "삼성": "Samsung", "현대": "Hyundai", "KB국민": "KB Kookmin", "롯데": "Lotte", "우리": "Woori", "하나": "Hana",
    "NH농협": "NH Nonghyup", "씨티": "Citi", "3건": "3", "상호": "Company", "크리에이터": "Creators", "입니다.": ".", "다음": "Next", "닫기": "Close", "취소": "Cancel",
    "확인": "OK", "저장": "Save", "내 정보": "My account", "마이페이지": "My page", "알림": "Notifications"
  };

  const keys = Object.keys(PHRASE).sort((a, b) => b.length - a.length);
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const RE = new RegExp(keys.map(esc).join("|"), "g");
  const RULES = [
    [/([\d,]+)\s*원(?![가-힣])/g, "₩$1"],
    [/(\d+)\s*일 이내/g, "within $1 days"],
    [/(\d+)\s*일(?![가-힣])/g, (m, n) => n + (n === "1" ? " day" : " days")],
    [/(\d+)\s*회(?![가-힣])/g, "$1×"],
    [/(\d+)\s*개(?![가-힣])/g, "$1"],
    [/(\d+)\s*편(?![가-힣])/g, "$1 videos"],
    [/(\d+)\s*년(?![가-힣])/g, (m, n) => n + (n === "1" ? " yr" : " yrs")],
    [/(\d+)\s*점(?![가-힣])/g, "$1 stars"],
    [/(\d+)\s*건(?![가-힣])/g, "$1"]
  ];
  const HAS_KO = /[가-힣]/;

  /* DB에서 온 서비스·크리에이터 문구 — 번역하지 않고 원문 유지 */
  let dbSet = new Set(), dbList = [];
  function buildDb() {
    const D = window.LIKHA_DATA; if (!D) return;
    const add = (v) => { if (v && HAS_KO.test(v)) String(v).split(/\n+/).forEach((x) => { x = x.trim(); if (x) dbSet.add(x); }); };
    D.SV.forEach((s) => { add(s.title); add(s.desc); add(s.hook); s.pk.forEach((p) => { add(p.desc); p.inc.forEach(add); }); s.opts.forEach((o) => { add(o.n); add(o.desc); }); s.faq.forEach((f) => { add(f.q); add(f.a); }); });
    D.CR.forEach((c) => { add(c.name); add(c.role); add(c.bio); (c.tools || []).forEach(add); });
    dbList = [...dbSet].filter((x) => x.length >= 6);
  }
  function isDb(t) {
    if (dbSet.has(t)) return true;
    if (t.length >= 6) for (const x of dbList) if (x.includes(t) || t.includes(x)) return true;
    return false;
  }

  function translate(text) {
    if (!text || !HAS_KO.test(text)) return text;
    const lead = text.match(/^\s*/)[0], trail = text.match(/\s*$/)[0], core = text.trim();
    if (EXACT[core]) return lead + EXACT[core] + trail;
    if (PHRASE[core]) return lead + PHRASE[core] + trail;
    if (isDb(core)) return text;
    let out = text.replace(RE, (m) => PHRASE[m]);
    RULES.forEach(([re, to]) => { out = out.replace(re, to); });
    const c2 = out.trim(); if (EXACT[c2]) out = lead + EXACT[c2] + trail;
    return out;
  }

  const SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, NOSCRIPT: 1 };
  /* 값이 실제로 바뀔 때만 쓴다 — 같은 값을 다시 쓰면 MutationObserver가 무한 반복됨 */
  function attrs(el) {
    if (!el.getAttribute) return;
    ["placeholder", "aria-label", "title", "alt"].forEach((a) => { const v = el.getAttribute(a); if (v && HAS_KO.test(v)) { const t = translate(v); if (t !== v) el.setAttribute(a, t); } });
    if (el.nodeName === "INPUT" && /^(button|submit)$/i.test(el.type) && HAS_KO.test(el.value)) { const t = translate(el.value); if (t !== el.value) el.value = t; }
  }
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { const t = translate(root.nodeValue); if (t !== root.nodeValue) root.nodeValue = t; return; }
    if (root.nodeType !== 1 || SKIP[root.nodeName] || root.closest && root.closest("[data-noi18n]")) return;
    attrs(root);
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
      acceptNode: (n) => n.nodeType === 1 ? (SKIP[n.nodeName] || n.hasAttribute("data-noi18n") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP) : NodeFilter.FILTER_ACCEPT
    });
    const texts = []; let n; while ((n = tw.nextNode())) texts.push(n);
    texts.forEach((t) => { const v = translate(t.nodeValue); if (v !== t.nodeValue) t.nodeValue = v; });
    root.querySelectorAll && root.querySelectorAll("[placeholder],[aria-label],[title],[alt],input[type=button],input[type=submit]").forEach((el) => {
      attrs(el);
    });
  }

  /* 헤더 전환 버튼 */
  function mountToggle() {
    if (document.getElementById("langBtn")) return;
    const slot = document.getElementById("authSlot"); if (!slot) return;
    const b = document.createElement("button");
    b.id = "langBtn"; b.type = "button"; b.className = "nl langbtn"; b.setAttribute("data-noi18n", "");
    b.setAttribute("aria-label", lang === "en" ? "한국어로 보기" : "View in English");
    b.innerHTML = lang === "en" ? "<b>EN</b> · 한" : "<b>한</b> · EN";
    b.addEventListener("click", () => { try { localStorage.setItem(KEY, lang === "en" ? "ko" : "en"); } catch (e) {} const u = new URL(location.href); u.searchParams.delete("lang"); location.replace(u.toString()); });
    slot.parentNode.insertBefore(b, slot);
    const st = document.createElement("style");
    st.textContent = ".langbtn{border:1px solid var(--line,#e5e7eb);background:transparent;border-radius:999px;padding:5px 10px;font-size:12px;line-height:1;cursor:pointer;color:inherit;white-space:nowrap;font-family:inherit}.langbtn b{font-weight:800}.langbtn:hover{background:rgba(0,0,0,.04)}";
    document.head.appendChild(st);
  }

  window.LIKHA_LANG = { get lang() { return lang; }, translate };
  function start() {
    mountToggle();
    if (lang !== "en") return;
    document.documentElement.lang = "en";
    const D = window.LIKHA_DATA;
    buildDb(); walk(document.body);
    if (D && D.ready) D.ready.then(() => { buildDb(); walk(document.body); });
    let busy = false;
    new MutationObserver((muts) => {
      if (busy) return; busy = true;
      try {
        if (D && D.SV && D.SV.length && !dbSet.size) buildDb();
        muts.forEach((m) => {
          if (m.type === "characterData") { const t = translate(m.target.nodeValue); if (t !== m.target.nodeValue) m.target.nodeValue = t; }
          else if (m.type === "attributes") walk(m.target);
          else m.addedNodes.forEach(walk);
        });
      } finally { busy = false; }
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["placeholder", "aria-label", "title"] });
    const tt = document.title; if (HAS_KO.test(tt)) document.title = translate(tt);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
