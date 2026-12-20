/* =====================================================================
 * 마음더하기학교 홈페이지 설정 파일 (site-config.js)
 * ---------------------------------------------------------------------
 * 홈페이지의 기본 정보·문구·연락처·서식 파일·대표 이미지·홍보영상 설정을 한곳에 모았습니다.
 * 코드는 건드리지 말고 이 파일의 값만 바꾸세요. 저장 후 새로고침하면 반영됩니다.
 * (공지·월간 학사일정은 기존 교직원 발행 화면 admin/ 에서 관리합니다.)
 *
 * ⚠️ 비밀번호·토큰 등 비밀 값은 절대 적지 마세요. 이 파일은 공개됩니다.
 * ⚠️ 학교가 확인하지 않은 정보(운영시간·시간표·비용 등)는 적지 마세요.
 * ===================================================================== */
const SITE_CONFIG = {
        // 1. 기본 학교 정보 & 푸터
        schoolName: '마음더하기학교',
        schoolSub: '인천시교육청 지정 치유형 위탁교육기관',
        phone: '032-503-7080',
        email: 'mdlove503@naver.com',
        fax: '032-503-7087',
        footerText: '개교연도: 2018년 | 중·고등학교 통합과정 치유형 대안학교',

        // 2. 홈 화면 슬로건 & 3대 카드
        heroBadge: '인천광역시교육청 지정 치유형 위탁교육기관',
        heroTitle: '학교에 가는 내일이,\n다시 기다려질 수 있도록.',
        heroSub: '학교생활이 힘들었던 아이들이 자신의 속도로 일상을 회복하고 배움의 즐거움을 되찾도록 함께합니다.',
        card1Title: '맞춤형 치유 교육과정',
        card1Desc: '보통교과, 대안교과(제과제빵·공예), 치료교과(집단상담·미술심리·실용음악)의 균형 잡힌 운영',
        card2Title: '위탁절차 및 양식 다운로드',
        card2Desc: '사전 상담부터 징검다리교실(적응교육), 정식 위탁까지의 절차 및 입학조사서 서식 다운로드',
        card3Title: '월간 학사일정',
        card3Desc: '네이버 블로그에 공지되는 월별 최신 학사일정과 부평 본교 찾아오시는 길 안내',

        // 3. 학교소개 탭
        aboutTitle: '학교소개',
        aboutGoals: '• 학생 개개인에게 최적화된 정신과적 진단 및 치료 제공\n• 소집단 중심의 정서적 지지 프로그램을 통한 사회성 향상\n• 자신에 대한 올바른 인식 및 적절한 자기표현과 강점 개발\n• 배움에 대한 긍정적인 태도 함양 및 사회적 단계에 맞는 진로교육\n• 가족을 치유하고 가정의 기능이 회복될 수 있도록 지원',
        aboutCiBlue: '정서적 안정과 차분한 마음',
        aboutCiCross: '상처받은 마음과 정신의 치유',
        aboutCiHeart: '사랑과 존중으로 학생들을 따뜻하게 보듬는 마음',
        aboutSpecial: '사제동행 음원 제작 프로젝트 (Vol.3 앨범 \'별의 꿈\', \'학교 가는 길\' 등 발매)',
        address: '인천광역시 부평구 부흥로 329, 로얄프라자 2층 (운영주체: 인천바오로의원)',
        mapQuery: '인천광역시 부평구 부흥로 329',   // 지도 앱 검색·주소 복사에 쓰는 주소(건물명·괄호 제외)
        subway:'• 인천 1호선 부평시장역 1번 출구 (도보 10분)\n• 서울 7호선 굴포천역 3번 출구 (도보 15분)\n• 1호선/인천1호선 부평역 21번 출구 (도보 15분)',
        bus: '• 부흥오거리(소망병원): 간선 10, 23, 24-1, 35, 45 / 지선 552, 555\n• 부평성당: 지선 555, 565\n• 나누리병원: 간선 10, 24-1, 35, 45 / 급행 905',

        // 4. 위탁절차 탭
        admissionTitle: '위탁절차 및 서류 안내',
        admissionDesc: '원적교 담임교사 협의 후 사전 상담 예약부터 적응교육 및 정식 위탁까지의 절차 안내',
        step1Title: '사전 상담 예약',
        step1Desc: '전화(032-503-7080) 후 학생·학부모 본교 방문 상담',
        step2Title: '신청서류 접수',
        step2Desc: '원적교 담임교사 협의 후 공문 및 위탁신청 서류 발송',
        step3Title: '적응교육 및 심의',
        step3Desc: '징검다리교실(적응기간) 이수 및 위원회 수탁 심의',
        step4Title: '위탁 승인 및 등교',
        step4Desc: '원적교 결과 통보 후 마음더하기학교 정식 등교',
        admissionNoticeTitle: '** 필수) 입학조사서 관련 유의사항 **',
        admissionItem1Text: '1. <입학조사서>는 아래의 양식 사용해 주세요.',
        admissionYearBadge: '2026 최신 서식',
        admissionBoxTitle: '마음더하기학교 입학(위탁)조사서 양식 다운로드',
        admissionParentFileUrl: 'files/마음더하기_입학조사서_학부모용(2026).hwp',
        admissionParentFileName: '마음더하기_입학조사서_학부모용(2026).hwp',
        admissionParentFileSize: '한글 HWP (75 KB)',
        admissionParentFileDesc: '보호자께서 작성하시는 학생 기본 인적사항, 성장 배경 및 위탁 신청 사유 서식',
        admissionStudentFileUrl: 'files/마음더하기_입학조사서_학생용(2026).hwp',
        admissionStudentFileName: '마음더하기_입학조사서_학생용(2026).hwp',
        admissionStudentFileSize: '한글 HWP (143 KB)',
        admissionStudentFileDesc: '위탁 희망 학생 본인이 직접 작성하는 자기소개, 학교생활 희망사항 및 기초 설문 서식',
        admissionNotes: "2. <입학조사서> 작성 시, 3장부터는 개인정보활용에 대한 동의가 필요합니다.\n작성하신 <입학조사서>는 오직 위탁 여부에 필요한 학생 이해 자료로만 사용되며\n위탁 취소 시, 파기 처리됨을 알려드립니다.\n\n3. 메일 제목은 \"[위탁신청] OO학교 김OO\"으로 작성해 주시고,\n메일 발송 후 마음더하기학교로 확인 전화 부탁드립니다.\n\n4. 2026학년도 <입학조사서>는 3월 3일 (화)부터 발송해주신 순번대로 면담을 진행하며,\n면담 일정은 개별적으로 안내드립니다.\n\n*****필독 사항) 작년 면담지를 사용하실 경우 위탁 신청에 불이익이 있을 수 있으니\n파일명을 반드시 확인해주시기 바랍니다.\n또한, 모든 서류는 반드시 본인이 자필로 작성해주시고\n(대필하지 마세요.)\n올바르게 스캔하여 보내주신 서류 또는 직접 제출한 서류만 접수되니\n유의해주시기 바랍니다.\n\n학교 메일 주소: mdlove503@naver.com\n\n문의사항 : 032-503-7080~4",

        // 5. 수업·행사활동 탭
        galleryTitle: '교육활동',
        galleryDesc: '네이버 블로그와 홈페이지의 교과수업, 체험활동, 교내행사 이야기를 사진과 글 그대로 전해드립니다.',

        // 6. 월간 학사일정 탭
        scheduleTitle: '월간 학사일정',
        scheduleDesc: '마음더하기학교 월별 학사일정입니다. 클릭하면 세부 일정 달력을 확인하실 수 있습니다.',

        // 7. 마음더하기 광장 탭
        communityTitle: '마음더하기 광장',
        communityDesc: '학부모 가정통신문, 학생들의 작품과 이야기, 교사 연구자료가 공유되는 공간입니다.',

    // ================= 2026-12 고도화에서 추가된 설정 =================

    // 위탁안내 > 입학조사서 작성·제출 안내 (아래 문구는 기존 "유의사항"에서 옮겨 정리한 것입니다.
    // 내용을 바꿀 때는 위의 admissionNotes(블로그 공지 아래 원문)와 서로 어긋나지 않게 함께 고쳐 주세요.)
    admissionHowToWrite: [
        '모든 서류는 반드시 본인이 자필로 작성합니다. (대필하지 마세요.)',
        '입학조사서 3장부터는 개인정보 활용에 대한 동의가 필요합니다.',
        '작성한 조사서는 위탁 여부에 필요한 학생 이해 자료로만 사용되며, 위탁 취소 시 파기됩니다.'
    ],
    admissionHowToSubmit: [
        '올바르게 스캔하여 이메일로 보내거나 직접 제출합니다. 그렇게 제출한 서류만 접수됩니다.',
        '메일 제목은 "[위탁신청] OO학교 김OO" 형식으로 작성합니다.',
        '메일 발송 후 마음더하기학교로 확인 전화를 주세요.',
        '발송해 주신 순번대로 면담을 진행하며, 면담 일정은 개별적으로 안내합니다.'
    ],
    admissionChecklist: [
        '올해 학년도 서식인지 파일명을 확인했습니다. (작년 서식은 위탁 신청에 불이익이 있을 수 있습니다)',
        '모든 서류를 자필로 작성했습니다.',
        '3장부터 개인정보 활용 동의를 작성했습니다.',
        '서류를 올바르게 스캔했습니다.',
        '메일 제목을 "[위탁신청] OO학교 김OO" 형식으로 적었습니다.',
        '메일 발송 후 학교로 확인 전화를 드리겠습니다.'
    ],

    /* ---------- 자주 묻는 질문(FAQ) ----------
     * 학교가 공식으로 확인한 답변만 status: 'confirmed' 로 적으세요. 이 항목만 홈페이지에 나옵니다.
     * status: 'review' 이거나 답변(a)이 비어 있는 항목은 "검토 목록"이라 홈페이지에 나타나지 않습니다.
     *   cat : 위탁 신청 / 학적 및 학사 / 학교생활 / 치료 및 상담 / 비용 및 행정
     *   a   : 답변. 줄을 나누려면 \n 사용
     *   link: (선택) 답변 아래 바로가기 { label: '글자', tab: 'admission', anchor: 'admission-docs' }
     *   src : (선택, 화면에 안 보임) 답변의 근거가 된 학교 안내문 — 담당자 확인용 메모
     * 새 답변을 확정하기 전에 반드시 학교 담당자의 확인을 받으세요. */
    faqCategories: ['위탁 신청', '학적 및 학사', '학교생활', '치료 및 상담', '비용 및 행정'],
    faq: [
        // ---- 공개 (이미 학교 홈페이지·블로그에 안내된 내용만 옮김) ----
        { status: 'confirmed', cat: '위탁 신청', q: '위탁 상담은 어떻게 시작하나요?',
          a: '전화(032-503-7080)로 문의해 주세요. 원적교 담임교사와 협의한 뒤 사전 상담을 예약하고, 학생과 학부모가 함께 학교를 방문해 상담합니다.',
          link: { label: '위탁 진행 순서 보기', tab: 'admission', anchor: 'admission-steps' }, src: '홈페이지 첫 화면 위탁 상담 안내' },
        { status: 'confirmed', cat: '위탁 신청', q: '입학조사서는 어디에서 받나요?',
          a: '위탁안내 페이지에서 학부모용과 학생용을 각각 내려받을 수 있습니다. 반드시 올해 학년도 서식을 사용해 주세요.',
          link: { label: '입학조사서 내려받기', tab: 'admission', anchor: 'admission-docs' }, src: '위탁절차 안내(블로그) 유의사항' },
        { status: 'confirmed', cat: '위탁 신청', q: '입학조사서는 어떻게 제출하나요?',
          a: '올바르게 스캔하여 이메일(mdlove503@naver.com)로 보내거나 직접 제출해 주세요. 메일 제목은 "[위탁신청] OO학교 김OO" 형식으로 작성하고, 메일을 보낸 뒤 학교로 확인 전화를 부탁드립니다. 모든 서류는 본인이 자필로 작성해야 하며 대필은 받지 않습니다.',
          link: { label: '작성·제출 방법 보기', tab: 'admission', anchor: 'admission-docs' }, src: '위탁절차 안내(블로그) 유의사항 2·3·필독' },
        { status: 'confirmed', cat: '위탁 신청', q: '지난해 입학조사서를 사용해도 되나요?',
          a: '지난해 서식을 사용하면 위탁 신청에 불이익이 있을 수 있습니다. 내려받은 파일의 이름에서 학년도를 꼭 확인해 주세요.',
          src: '위탁절차 안내(블로그) 필독 사항' },
        { status: 'confirmed', cat: '학교생활', q: '어떤 수업과 활동을 하나요?',
          a: '보통교과, 대안교과(제과제빵·공예), 치료교과(집단상담·미술심리·실용음악)로 운영합니다. 교과수업과 체험활동, 교내행사의 모습은 교육활동 게시판에서 볼 수 있습니다.',
          link: { label: '교육활동 보러 가기', tab: 'gallery' }, src: '홈페이지 첫 화면 카드, 교육활동 게시판' },
        { status: 'confirmed', cat: '치료 및 상담', q: '학교는 누가 운영하고, 치료와 교육은 어떻게 연결되나요?',
          a: '마음더하기학교는 인천바오로의원이 운영합니다. 학생 개개인에게 맞는 정신과적 진단과 치료, 소집단 중심의 정서 지지 프로그램을 교육과 함께 제공하는 것을 설립 목적으로 합니다.',
          link: { label: '설립목적 보기', tab: 'about', anchor: 'about-goals' }, src: '학교소개 > 설립목적' },
        { status: 'confirmed', cat: '비용 및 행정', q: '입학조사서에 적은 개인정보는 어떻게 쓰이나요?',
          a: '작성한 입학조사서는 위탁 여부를 판단하는 데 필요한 학생 이해 자료로만 사용되며, 위탁이 취소되면 파기됩니다. 입학조사서 3장부터는 개인정보 활용에 대한 동의가 필요합니다.',
          src: '위탁절차 안내(블로그) 유의사항 2' },

        // ---- 검토 목록 (학교 확인 전: 홈페이지에 나오지 않음. 확인되면 a를 쓰고 status를 'confirmed'로) ----
        { status: 'review', cat: '위탁 신청', q: '누가 위탁을 신청할 수 있나요?', a: '' },
        { status: 'review', cat: '위탁 신청', q: '학생이 직접 신청할 수 있나요?', a: '' },
        { status: 'review', cat: '위탁 신청', q: '원적교와의 협의는 꼭 필요한가요?', a: '' },
        { status: 'review', cat: '위탁 신청', q: '신청부터 등교까지 얼마나 걸리나요?', a: '' },
        { status: 'review', cat: '학적 및 학사', q: '위탁교육을 받는 동안 학적은 어떻게 되나요?', a: '' },
        { status: 'review', cat: '학적 및 학사', q: '출결은 어떻게 처리되나요?', a: '' },
        { status: 'review', cat: '학적 및 학사', q: '성적은 어떻게 처리되나요?', a: '' },
        { status: 'review', cat: '학적 및 학사', q: '졸업장은 어느 학교에서 받나요?', a: '' },
        { status: 'review', cat: '학적 및 학사', q: '원적교로 복귀할 수 있나요?', a: '' },
        { status: 'review', cat: '학교생활', q: '하루 일과는 어떻게 되나요?', a: '' },
        { status: 'review', cat: '학교생활', q: '점심은 어떻게 하나요?', a: '' },
        { status: 'review', cat: '학교생활', q: '학교에 적응하기 어려워하면 어떻게 하나요?', a: '' },
        { status: 'review', cat: '치료 및 상담', q: '낮병원을 함께 이용해야 하나요?', a: '' },
        { status: 'review', cat: '치료 및 상담', q: '교육과 치료는 어떤 순서로 진행되나요?', a: '' },
        { status: 'review', cat: '치료 및 상담', q: '학생 상담은 어떻게 진행되나요?', a: '' },
        { status: 'review', cat: '치료 및 상담', q: '보호자 상담도 받을 수 있나요?', a: '' },
        { status: 'review', cat: '비용 및 행정', q: '교육비와 치료비는 얼마인가요?', a: '' },
        { status: 'review', cat: '비용 및 행정', q: '신청할 때 준비할 서류는 무엇인가요?', a: '' }
    ],

    /* ---------- 우리 학교의 하루 ----------
     * 학교가 확인한 시간·내용을 채운 뒤 enabled 를 true 로 바꾸면 메뉴와 학생 바로가기가 나타납니다.
     * (enabled 가 false 이면 이 페이지는 메뉴 어디에도 나오지 않습니다.)
     *   steps[].time  : '08:50' 또는 '08:50 ~ 09:10' (비워 두면 시간 열 없이 순서만 표시)
     *   steps[].desc  : 그 시간에 하는 일 한두 문장
     *   steps[].photo : (선택) 사진 주소 — 학생 얼굴이 크게 나오지 않고 공개 동의가 확인된 사진만
     *   weekly        : (선택) 요일별 시간표. rows[].cells 는 days 순서대로 과목명을 적습니다.
     * ⚠️ 학교가 확인하지 않은 시간·일정은 적지 마세요. */
    dayPage: {
        enabled: false,
        lead: '등교부터 하교까지, 학생들의 하루를 순서대로 소개합니다.',
        steps: [
            { title: '등교', time: '', desc: '', photo: '', photoAlt: '' },
            { title: '아침 활동', time: '', desc: '', photo: '', photoAlt: '' },
            { title: '오전 교과수업', time: '', desc: '', photo: '', photoAlt: '' },
            { title: '점심시간', time: '', desc: '', photo: '', photoAlt: '' },
            { title: '오후 체험수업', time: '', desc: '', photo: '', photoAlt: '' },
            { title: '상담 및 개별 지원', time: '', desc: '', photo: '', photoAlt: '' },
            { title: '하교', time: '', desc: '', photo: '', photoAlt: '' }
        ],
        weekly: { title: '요일별 시간표', days: ['월', '화', '수', '목', '금'], rows: [] },
        note: ''
    },

    // 첫 화면 버튼 문구
    heroCta1: '우리 학교 둘러보기',
    heroCta2: '위탁 상담 안내',

    /* ---------- 홈 사진 ----------
     * heroSlides : 홈 맨 위 큰 사진 슬라이드 (cap 설명, img 사진 주소). 첫 장이 가장 먼저 보입니다.
     * homeGallery: 홈 "포토갤러리" (id 연결할 블로그 글 번호, cap 설명, img 사진 주소)
     * 학생 얼굴이 크게 나오지 않는 활동 사진만 쓰세요. 학교 블로그 사진이거나 학교가 권리를 가진 사진만 가능합니다. */
    heroSlides: [
        { cap: '공주, 군산 역사문학기행', img: 'https://mblogthumb-phinf.pstatic.net/MjAyNjEwMjhfMTE1/MDAxNzkzMTU0NzA4NjU2.3mrf30rRwSnne-u--SScGEVPp3nVjbHGG-qOqZBnCk8g.p-xBWczqYaS1EBdsKfQM93GPKh7CgsqL94Jd2vjKMk0g.JPEG/KakaoTalk_20261026_111859310_07.jpg?type=w966' },
        { cap: '제주도 수학여행', img: 'https://mblogthumb-phinf.pstatic.net/MjAyNjA2MDRfMTc4/MDAxNzgwNTM3MTM3MTY4.traYiDMlS4pQbvpU3YRNyJJTj590NzH9hCV2LdJEZlgg.17_4Lz7OFyC3lUE4XxHoSRdQGy1_EQW9z5jF5ujR7jsg.JPEG/KakaoTalk_20260520_115526176_15.jpg?type=w966' },
        { cap: '동행더하기 · 흑백요리사', img: 'https://mblogthumb-phinf.pstatic.net/MjAyNjAzMTlfNSAg/MDAxNzczODk5MjEzNjM3.enKsWgo4yYEAWq5iUTHQ6GQZDsXEioyqDyMkc48gWUog.clW2PtdSSxWDeJLVktcbIeWkbnLjcQeNJ6jp_O6Kar4g.JPEG/KakaoTalk_20260319_135805168_29.jpg?type=w966' },
        { cap: '경주 수학여행', img: 'https://mblogthumb-phinf.pstatic.net/MjAyNTA1MjBfMjI4/MDAxNzQ3NzIwMTY0NTc2.5aYXMKaPql_6d3w4849w9I9myubJPcHAVSggRbLu7Ikg.hQGi6MDVySnORcd5sGNL8SDf8ZQ15zIGOQrvvjfNzFMg.JPEG/KakaoTalk_20250520_132205911_23.jpg?type=w966' },
        { cap: '생태환경교육 · 감자 심기', img: 'https://mblogthumb-phinf.pstatic.net/MjAyNjA0MDJfMTI1/MDAxNzc1MDg3MjAwODcw.YipVP2B1Up4bYscALOKnW3nxEYJC7AsV4ylMxiYYwkkg.NJLUHZTg26axkb3pgfnwrvG_Bf2xgUTROMX7jaJDkbog.JPEG/KakaoTalk_20260401_150935372_24.jpg?type=w966' },
        { cap: '동물친구교실', img: 'https://mblogthumb-phinf.pstatic.net/MjAyNjEwMDZfMjMz/MDAxNzkxMjUxOTYzMDQz.3Ze15gQjN0O31f_WZPFWOFrsF20oPtiHwoU6e3WY6Ekg.VWkd_7APxdCu6u3iosmumudQe-n4dExqnbBrF0Gh3JQg.JPEG/KakaoTalk_20260904_104807569_09.jpg?type=w966' },
        { cap: '진로체험활동 · 케이크 만들기', img: 'https://mblogthumb-phinf.pstatic.net/MjAyNjEwMDZfMTcz/MDAxNzkxMjQ2NTAwMDQx.S0EWANyb7rlndQUK6onnjr5tt48F4BRN3WBOlqJWzD4g.rpEc2YGWbX_ojdpAKkLS6gLzQpOPe8osru5_MqAxABcg.JPEG/KakaoTalk_20260916_153228942_09.jpg?type=w966' }
    ],
    homeGallery: [
        { id: '224508293548', cap: '학교 음원 발매', img: 'https://mblogthumb-phinf.pstatic.net/MjAyNjEyMDhfNjMg/MDAxNzk2Njk1Mzc2MDEz.Nfh8LZ52XY01orxgWSwp1eiGMoVfQcfkeaQGzD7kHlUg.X8lYOZ5ErWLI4rSaE_HruWsZS_VA_055lQ2nYzxwCEog.PNG/%EC%9D%8C%EC%9B%90_%ED%91%9C%EC%A7%80(%EC%8B%A0%EC%86%8C%EC%97%B0).png?type=w800' },
        { id: '224237897982', cap: '생태환경교육 · 감자 심기', img: 'https://mblogthumb-phinf.pstatic.net/MjAyNjA0MDJfMTI1/MDAxNzc1MDg3MjAwODcw.YipVP2B1Up4bYscALOKnW3nxEYJC7AsV4ylMxiYYwkkg.NJLUHZTg26axkb3pgfnwrvG_Bf2xgUTROMX7jaJDkbog.JPEG/KakaoTalk_20260401_150935372_24.jpg?type=w800' },
        { id: '224432736072', cap: '동물친구교실', img: 'https://mblogthumb-phinf.pstatic.net/MjAyNjEwMDZfMjMz/MDAxNzkxMjUxOTYzMDQz.3Ze15gQjN0O31f_WZPFWOFrsF20oPtiHwoU6e3WY6Ekg.VWkd_7APxdCu6u3iosmumudQe-n4dExqnbBrF0Gh3JQg.JPEG/KakaoTalk_20260904_104807569_09.jpg?type=w800' },
        { id: '224432636502', cap: '진로체험 · 케이크 만들기', img: 'https://mblogthumb-phinf.pstatic.net/MjAyNjEwMDZfMTcz/MDAxNzkxMjQ2NTAwMDQx.S0EWANyb7rlndQUK6onnjr5tt48F4BRN3WBOlqJWzD4g.rpEc2YGWbX_ojdpAKkLS6gLzQpOPe8osru5_MqAxABcg.JPEG/KakaoTalk_20260916_153228942_09.jpg?type=w800' },
        { id: '224305523313', cap: '제주도 수학여행', img: 'https://mblogthumb-phinf.pstatic.net/MjAyNjA2MDRfMTc4/MDAxNzgwNTM3MTM3MTY4.traYiDMlS4pQbvpU3YRNyJJTj590NzH9hCV2LdJEZlgg.17_4Lz7OFyC3lUE4XxHoSRdQGy1_EQW9z5jF5ujR7jsg.JPEG/KakaoTalk_20260520_115526176_15.jpg?type=w800' }
    ],
    /* ---------- 학생 사진 보호 (목록·홈 대표 이미지) ----------
     * 치료를 받는 학생들이 다니는 학교이므로, 목록·홈의 대표 이미지는 기본으로 사진을 보여 주지 않고 표지로 대신합니다.
     * 사진이 나오는 글은 아래 둘 중 하나에 들어 있는 글뿐입니다. 학생이 알아볼 수 있게 나온 사진은 넣지 마세요.
     *   safeThumbs     : 블로그의 대표 사진이 그림·음식·풍경·포스터라서 그대로 써도 되는 글 번호
     *   thumbOverrides : (아래) 다른 사진으로 직접 지정한 글
     * thumbPolicy 를 'all' 로 바꾸면 예전처럼 모든 글에 첫 사진을 보여 줍니다(권장하지 않음). */
    thumbPolicy: 'safeOnly',
    safeThumbs: ['224508293548', '224103353495', '223642702286', '223627115599', '223570457530', '223453384483', '223474358496'],

    /* ---------- 대표 이미지 직접 지정 ----------
     * 블로그 글의 대표 이미지는 기본적으로 "본문의 첫 번째 사진"입니다.
     * 다른 사진을 쓰고 싶으면 글 번호(블로그 주소 맨 끝 숫자)를 키로 적으세요.
     *   '글번호': 2           → 본문의 2번째 사진 사용 (스티커 제외, 1부터 셉니다)
     *   '글번호': 'https://…' → 이 주소의 사진 사용
     *   '글번호': ''          → 사진 없이 기본 표지 사용
     * 학생 얼굴이 크게 나온 사진은 피해 주세요.                                  */
    thumbOverrides: {
        // 학생이 나오지 않는 사진으로 지정한 글 (제목 옆은 글 설명)
        '224456548510': 'https://mblogthumb-phinf.pstatic.net/MjAyNjEwMjhfMTE1/MDAxNzkzMTU0NzA4NjU2.3mrf30rRwSnne-u--SScGEVPp3nVjbHGG-qOqZBnCk8g.p-xBWczqYaS1EBdsKfQM93GPKh7CgsqL94Jd2vjKMk0g.JPEG/KakaoTalk_20261026_111859310_07.jpg?type=w800',   // 2026 공주, 군산 역사문학기행
        '224305523313': 'https://mblogthumb-phinf.pstatic.net/MjAyNjA2MDRfMTc4/MDAxNzgwNTM3MTM3MTY4.traYiDMlS4pQbvpU3YRNyJJTj590NzH9hCV2LdJEZlgg.17_4Lz7OFyC3lUE4XxHoSRdQGy1_EQW9z5jF5ujR7jsg.JPEG/KakaoTalk_20260520_115526176_15.jpg?type=w800',   // 2026 제주도 수학여행
        '224222250318': 'https://mblogthumb-phinf.pstatic.net/MjAyNjAzMTlfNSAg/MDAxNzczODk5MjEzNjM3.enKsWgo4yYEAWq5iUTHQ6GQZDsXEioyqDyMkc48gWUog.clW2PtdSSxWDeJLVktcbIeWkbnLjcQeNJ6jp_O6Kar4g.JPEG/KakaoTalk_20260319_135805168_29.jpg?type=w800',   // 2026 동행더하기_흑백요리사
        '223871752745': 'https://mblogthumb-phinf.pstatic.net/MjAyNTA1MjBfMjI4/MDAxNzQ3NzIwMTY0NTc2.5aYXMKaPql_6d3w4849w9I9myubJPcHAVSggRbLu7Ikg.hQGi6MDVySnORcd5sGNL8SDf8ZQ15zIGOQrvvjfNzFMg.JPEG/KakaoTalk_20250520_132205911_23.jpg?type=w800',   // 2025 경주 수학여행
        '224237897982': 'https://mblogthumb-phinf.pstatic.net/MjAyNjA0MDJfMTI1/MDAxNzc1MDg3MjAwODcw.YipVP2B1Up4bYscALOKnW3nxEYJC7AsV4ylMxiYYwkkg.NJLUHZTg26axkb3pgfnwrvG_Bf2xgUTROMX7jaJDkbog.JPEG/KakaoTalk_20260401_150935372_24.jpg?type=w800',   // 2026 생태환경교육_감자 심기
        '224432736072': 'https://mblogthumb-phinf.pstatic.net/MjAyNjEwMDZfMjMz/MDAxNzkxMjUxOTYzMDQz.3Ze15gQjN0O31f_WZPFWOFrsF20oPtiHwoU6e3WY6Ekg.VWkd_7APxdCu6u3iosmumudQe-n4dExqnbBrF0Gh3JQg.JPEG/KakaoTalk_20260904_104807569_09.jpg?type=w800',   // 2026 동물친구교실
        '224432636502': 'https://mblogthumb-phinf.pstatic.net/MjAyNjEwMDZfMTcz/MDAxNzkxMjQ2NTAwMDQx.S0EWANyb7rlndQUK6onnjr5tt48F4BRN3WBOlqJWzD4g.rpEc2YGWbX_ojdpAKkLS6gLzQpOPe8osru5_MqAxABcg.JPEG/KakaoTalk_20260916_153228942_09.jpg?type=w800'    // 2026 진로체험활동_케이크 만들기
    },
    /* ---------- 학교 홍보영상 (30~60초) ----------
     * enabled 를 true 로 바꾸고 아래를 채우면 홈 화면에 영상 구역이 나타납니다.
     * enabled 가 false 이거나 src 가 비어 있으면 구역 자체가 보이지 않습니다.
     *   type 'youtube' : src 에 유튜브 영상 ID (예: 'abcdEFGhijk')
     *   type 'file'    : src 에 영상 파일 주소(.mp4), captions 에 자막 파일(.vtt) 주소
     * 영상은 사용자가 재생 버튼을 눌러야 시작하며, 소리 자동재생은 하지 않습니다. */
    video: {
        enabled: false,
        type: 'youtube',
        src: '',
        poster: '',
        captions: '',
        title: '우리의 하루는 이렇게 달라집니다.'
    },

    /* ---------- 학교 공간 / 교직원 / 학생 작품 (공개 확인된 것만) ----------
     * 세 화면 모두 enabled 가 true 이고, approved: true 인 항목이 하나 이상 있을 때만 메뉴에 나타납니다.
     * approved: true 는 "학교(필요하면 학생·보호자 동의 포함)가 공개를 확인했다"는 표시입니다. 확인 전에는 쓰지 마세요.
     *   spaces : 학교 공간 둘러보기  → 학교소개 메뉴  (항목: title 공간 이름, desc 설명, photo 사진 주소, photoAlt 사진 설명)
     *   staff  : 교직원 소개         → 학교소개 메뉴  (항목: name 이름, role 담당, desc 소개, photo 사진 주소) ※ 공개 동의된 분만
     *   works  : 우리가 만든 이야기  → 교육활동 메뉴  (항목: title 작품명, desc 설명, photo 작품 사진, credit '2026 ○○ 동아리' 식 표기,
     *            link 원본 글·영상 주소)               ※ 학생 이름·얼굴은 동의 범위 안에서만
     * 사진은 학교가 권리를 가진 파일이거나 블로그 사진만 쓰세요. 예시:
     *   items: [{ approved: true, title: '도서실', desc: '…', photo: 'https://…jpg', photoAlt: '창가 책상이 놓인 도서실' }]   */
    infoPages: {
        spaces: { enabled: false, title: '학교 공간 둘러보기', lead: '학교에 오면 만나게 될 공간입니다.', note: '', items: [] },
        staff:  { enabled: false, title: '교직원 소개', lead: '', note: '', items: [] },
        works:  { enabled: false, title: '우리가 만든 이야기', lead: '학생들이 직접 만든 작품과 활동 기록입니다.', note: '', items: [] }
    }
};
