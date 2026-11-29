/* 주간 리포트 2026-11-30 (기간 2026.11.23 – 11.29). 구조 설명: docs/assets/README.md */
window.REPORT = {
  "type": "weekly",
  "issue": {
    "brand": "GUIDE SAMJUNG",
    "titleOutline": "DISPLAY",
    "titleSolid": "TREND",
    "date": "NOV 30 2026",
    "vol": "WEEKLY 2026-W49",
    "period": "2026.11.23 – 11.29",
    "side": "GUIDE SAMJUNG DISPLAY TREND · WEEKLY 2026-11-30",
    "pageTitle": "주간 디테일 2026.11.23 – 11.29 · Guide Samjung Display Trend"
  },
  "cover": {
    "photo": {
      "src": "../../assets/img/city-night-crowd.jpg",
      "alt": "전광판 아래 밤거리 인파",
      "credit": "Photo: B C / Unsplash",
      "caption": "수집 기사 671건 중 실무 관련 소식을 골랐습니다",
      "tag": "THIS WEEK"
    },
    "briefTitle": "이번 주 핵심 3줄",
    "brief": [
      [
        "원가·가격",
        "PCB 값 상승으로 LED 원가 +2%(TrendForce), 북미 dvLED ㎡당 판매가 -41%(PMA) (11/24)"
      ],
      [
        "Epson",
        "한국엡손, 최대 500인치 4K 레이저 홈시네마 프로젝터 2종 출시 (11/26)"
      ],
      [
        "미디어파사드",
        "롯데백화점 명동, 가로 77m×세로 21m 미디어파사드 12/1 가동"
      ]
    ]
  },
  "sections": [
    {
      "id": "hot",
      "outline": "HOT",
      "solid": "ISSUE",
      "desc": "이번 주 가장 먼저 챙겨야 할 소식",
      "blocks": [
        {
          "kind": "feature",
          "layout": "split",
          "photo": {
            "src": "../../assets/img/screen-pixels-macro.jpg",
            "alt": "화면 픽셀 근접 촬영",
            "credit": "Photo: Michael Maasen / Unsplash",
            "caption": "원가는 오르고 판매가는 내립니다",
            "tag": "LED"
          },
          "stories": [
            {
              "label": "원가",
              "title": "TrendForce: PCB 값 상승으로 4분기 COB·SMD LED 원가 약 2% 올라",
              "body": "TrendForce는 P1.25(픽셀피치 1.25mm) 제품 기준 COB·SMD LED 디스플레이의 부품 원가(BOM)가 4분기에 전 분기보다 약 2% 올랐다고 11/24 발표했습니다. 4층 PCB 값이 10~15% 오른 것이 가장 큰 원인입니다. AI 서버용 고부가 기판이 전자급 유리섬유 천 생산량을 가져가면서 일반 기판 소재 공급이 줄고 납기가 길어졌습니다. 반면 MiP 패키지 값이 약 9% 내려 P1.25 MiP 제품 원가는 약 4% 낮아졌고, 고급 전원장치는 5~15% 내렸습니다.",
              "src": [
                [
                  "TrendForce (11/24)",
                  "https://www.trendforce.com/presscenter/news/20261124-13318.html"
                ]
              ],
              "why": "구동 IC·컨트롤러·SMD 패키지 값은 그대로였습니다. 견적 유효기간이 긴 프로젝트는 PCB 원가 변동을 감안하는 것이 좋습니다(해석).",
              "est": true
            },
            {
              "label": "가격",
              "title": "PMA Research: 북미 dvLED ㎡당 평균 판매가 41% 하락",
              "body": "시장조사업체 PMA Research는 북미 프로AV 유통망에서 직시형 LED(dvLED)의 ㎡당 평균 판매가가 2025년 4분기부터 2026년 3분기 사이 41% 떨어졌다고 밝혔습니다. 하락은 2026년 1분기에 시작해 3분기에 빨라졌습니다. 판매된 제품의 평균 픽셀피치는 2023년 1.8mm 이상에서 약 1.6mm로 작아졌습니다.",
              "src": [
                [
                  "Installation (11/24)",
                  "https://www.installation-international.com/technology/displays-signage/pma-research-reports-41-per-cent-drop-in-dvled-prices"
                ]
              ],
              "why": "설치 면적은 늘었지만 매출은 그만큼 늘지 않았다는 분석입니다. 지난주 Futuresource(2025년 평균 가격 11.2% 하락)와 같은 방향입니다."
            }
          ]
        }
      ]
    },
    {
      "id": "led",
      "outline": "LED",
      "solid": "SIGNAL",
      "desc": "실내 파인피치 · 실외 전광판 · 컨트롤러 (Novastar, Colorlight)",
      "blocks": [
        {
          "kind": "feature",
          "layout": "grid",
          "photo": {
            "src": "../../assets/img/ai-led-install-lobby.jpg",
            "alt": "로비에서 LED 캐비닛을 설치하는 작업자",
            "credit": "AI 생성 이미지 (Gemini)",
            "caption": "조달 등록과 곡면 COB, 선택지가 늘었습니다",
            "tag": "LED"
          },
          "stories": [
            {
              "label": "조달",
              "title": "포유디지탈, 실내 LED 전광판 11개 모델 나라장터 등록 (P1.25~P2.5)",
              "body": "포유디지탈이 실내용 LED 전광판 11개 모델을 조달청 나라장터 종합쇼핑몰에 등록했습니다(물품분류번호 5512190301, 안내전광판). SMD 7종·COB 4종이며 캐비닛은 1000×500mm, 640×480mm(4:3), 600×337.5mm(16:9), 500×250mm 4개 시리즈입니다. 픽셀피치 1.25~2.5mm, 휘도 600니트이고, 여러 곳의 전광판을 한 곳에서 관리하는 통합관제 소프트웨어(CMS)를 함께 지원합니다.",
              "src": [
                [
                  "전자신문 (11/24)",
                  "https://www.etnews.com/20261124000371"
                ]
              ],
              "why": "회사 주력 피치대(P1~P2.5) 제품이 조달 쇼핑몰에 늘고 있습니다. 학교·공공기관 입찰 시 비교 대상이 됩니다."
            },
            {
              "label": "마이크로 LED",
              "title": "예술의전당 한가람미술관에 303인치 마이크로LED 미디어월 설치",
              "body": "한국디스플레이협회는 LG전자·LG디스플레이·쿠도커뮤니케이션이 협력해 예술의전당 한가람미술관에 303인치 마이크로LED 미디어월을 설치했다고 밝혔습니다. 68인치 모듈 10개를 이어 가로 7.5m×세로 1.7m로 만들었고, 30㎛ 이하 초미세 LED 칩을 화소별로 제어하는 능동구동(AM) 방식으로 4K TV의 2.5배 해상도를 구현했습니다. 패널은 LG디스플레이, 모듈은 LG전자, 제작·설치는 쿠도커뮤니케이션이 맡았습니다.",
              "src": [
                [
                  "시사저널e (11/29)",
                  "https://www.sisajournal-e.com/news/articleView.html?idxno=425363"
                ],
                [
                  "THE ELEC (11/29)",
                  "https://www.thelec.net/news/articleView.html?idxno=15947"
                ]
              ],
              "why": "국내 업체가 마이크로LED 패널부터 설치까지 맡은 사례입니다. 이번 주 삼성디스플레이의 ams OSRAM 지분 투자(9.1%)는 참고 기사에 넣었습니다."
            },
            {
              "label": "COB 곡면",
              "title": "SiliconCore, 오목·볼록 모두 되는 플렉서블 COB 패널 'Enlighten Flex'",
              "body": "SiliconCore가 곡면 설치용 플렉서블 COB LED 패널 Enlighten Flex를 내놨습니다. 픽셀피치는 0.9mm와 1.2mm이며 오목·볼록 곡면 모두 가능합니다. 밝기 1,000니트, 모듈당 소비전력 18W이고 기업 로비, 방송 스튜디오 등을 용도로 제시했습니다.",
              "src": [
                [
                  "invidis·Sixteen:Nine (11/26)",
                  "https://invidis.com/news/2026/11/siliconcore-unveils-a-flexible-cob-led-panel/"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "epson",
      "outline": "EPSON",
      "solid": "BEAM",
      "desc": "Epson 프로젝터 · 프린터",
      "blocks": [
        {
          "kind": "feature",
          "layout": "grid",
          "photo": {
            "src": "../../assets/img/ai-lecture-projector.jpg",
            "alt": "천장형 프로젝터가 있는 대학 강의실",
            "credit": "AI 생성 이미지 (Gemini)",
            "caption": "4K 레이저, 500인치까지",
            "tag": "EPSON"
          },
          "stories": [
            {
              "label": "Epson 홈시네마",
              "title": "한국엡손, 최대 500인치 4K 레이저 홈시네마 프로젝터 EH-LS7000·LS5000 출시 (11/26)",
              "body": "한국엡손이 리얼 4K(3840×2160) 레이저 홈시네마 프로젝터 2종을 출시했습니다. EH-LS7000은 3,600 ISO 루멘·명암비 5,000,000:1, EH-LS5000은 2,500 ISO 루멘·3,000,000:1이며 레이저 수명은 노멀 모드 2만 시간입니다. 투사 거리 1.1~14.7m에서 40~500인치 화면을 만들 수 있고 렌즈 시프트와 전면 배기 구조를 갖췄습니다. 팬 소음은 노멀 모드 25dB로 전작보다 10dB 낮아졌습니다.",
              "src": [
                [
                  "씨넷코리아 (11/26)",
                  "https://www.cnet.co.kr/view/?no=20261126215709"
                ],
                [
                  "이코노믹리뷰 (11/26)",
                  "https://www.econovill.com/news/articleView.html?idxno=758648"
                ]
              ],
              "why": "전면 배기 구조라 선반·가구 안 설치에 유리합니다. 투사 거리 범위가 넓어 기존 천장 브라켓 위치를 그대로 쓰기 쉽습니다."
            }
          ]
        }
      ]
    },
    {
      "id": "class",
      "outline": "CLASS",
      "solid": "& MEET",
      "desc": "전자칠판 · 교육용 LED",
      "blocks": [
        {
          "kind": "feature",
          "layout": "grid",
          "photo": {
            "src": "../../assets/img/conference-presentation.jpg",
            "alt": "회의실 화면 앞 발표",
            "credit": "Photo: Vitaly Gariev / Unsplash",
            "caption": "교실 화면, 구매 방식이 바뀝니다",
            "tag": "교육"
          },
          "stories": [
            {
              "label": "교육 조달",
              "title": "인천 전자칠판 비리 피고인 전원 항소, 인천교육청은 내년 전자칠판 보급 예산 없어",
              "body": "1심에서 징역 12년·10년을 받은 전 인천시의원 2명과 뇌물을 건넨 납품업체 관계자 3명이 모두 항소했습니다. 항소심은 서울고법 인천원외재판부에서 열립니다. EBS에 따르면 인천시교육청은 올해에 이어 내년에도 교육청 차원의 전자칠판 보급 계획이 없고, 필요한 학교가 자체 구매하도록 지원하겠다고 밝혔습니다. 인천의 전자칠판 보급률은 약 25%로 다른 시도(30~50%)보다 낮습니다.",
              "src": [
                [
                  "경기일보 (11/25)",
                  "https://www.kyeonggi.com/article/20261125580489"
                ],
                [
                  "EBS (11/25)",
                  "http://news.ebs.co.kr/ebsnews/allView/60794312/N"
                ]
              ],
              "why": "인천 지역은 당분간 교육청 일괄 구매 대신 학교별 자체 구매가 됩니다. 영업 대상이 교육청에서 개별 학교로 바뀝니다(해석).",
              "est": true
            },
            {
              "label": "교육 LED",
              "title": "미국 대학 강의실, COB LED와 Brompton Tessera 프로세서로 수업·방송 동시 운영",
              "body": "미국 앨라배마주 Highlands College의 강의 스튜디오에 THOR AV의 파인피치 COB LED 'Strata Ultimate'가 설치됐습니다. 강의실 학생과 온라인 시청자에게 같은 화질을 보여주기 위해 Brompton Tessera LED 프로세서를 썼으며, Strata Ultimate의 첫 설치 사례입니다.",
              "src": [
                [
                  "LSi Online (11/27)",
                  "https://www.lsionline.com/news/bromptons-tessera-bridges-teaching-and-live-broadcast/"
                ]
              ],
              "why": "카메라로 촬영하는 강의실 LED는 프로세서의 주사율·색 보정이 중요합니다."
            }
          ]
        }
      ]
    },
    {
      "id": "media",
      "outline": "MEDIA ART",
      "solid": "TECH",
      "desc": "미디어파사드 · 아나모픽",
      "blocks": [
        {
          "kind": "feature",
          "layout": "grid",
          "photo": {
            "src": "../../assets/img/led-artbox.jpg",
            "alt": "빈 박물관 지구의 디지털 스크린 아트",
            "credit": "Photo: Arno Senoner / Unsplash",
            "caption": "도심 외벽이 계속 화면이 됩니다",
            "tag": "MEDIA ART"
          },
          "stories": [
            {
              "label": "미디어파사드",
              "title": "롯데백화점 명동 본점, 가로 77m×세로 21m 미디어파사드 12/1 가동",
              "body": "롯데백화점은 명동 본점 외벽의 가로 77m, 세로 21m 미디어파사드 '롯데타운 라이트'를 12/1부터 운영합니다. 서울시·중구의 옥외광고물 자유표시구역 '명동스퀘어' 조성사업의 하나로, 한국 전통문화·K팝 영상 등을 상영합니다. 개장일에는 나전칠기 작품을 재해석한 미디어아트 4편을 공개합니다.",
              "src": [
                [
                  "웹이코노미 (11/29)",
                  "https://www.webeconomy.co.kr/news/articleView.html?idxno=2394261"
                ],
                [
                  "스포츠동아 (11/29)",
                  "https://sports.donga.com/economy/article/all/20261129/135108403/1"
                ]
              ],
              "why": "명동에 신세계(신세계스퀘어)에 이어 대형 화면이 하나 더 늘었습니다. 지난주 학술대회에서 다룬 명동 자유표시구역 2단계 사업의 결과물입니다."
            },
            {
              "label": "공공 미디어파사드",
              "title": "옛 전남도청 별관 외벽 917㎡에 5·18 미디어파사드 설치 (내년 4월까지)",
              "body": "문화체육관광부 옛전남도청복원추진단은 내년 4월까지 옛 전남도청 별관에 미디어파사드를 설치하고 5·18 관련 영상을 제작한다고 밝혔습니다. 화면이 될 별관 전면은 길이 53.67m, 높이 17.09m(약 917㎡)입니다. 영상은 4K 이상으로 3편 이상 만들며, 나중에 콘텐츠를 바꿀 수 있도록 소프트웨어와 네트워크를 구축합니다.",
              "src": [
                [
                  "헤럴드경제 (11/24)",
                  "https://biz.heraldcorp.com/article/10947523"
                ]
              ],
              "why": "콘텐츠 교체용 소프트웨어·네트워크까지 사업 범위에 들어간 공공 발주입니다."
            },
            {
              "label": "아나모픽",
              "title": "치즈랩, AI 도구로 평면·피라미드형 LED에 착시 입체 영상 제작",
              "body": "AI 콘텐츠 스타트업 치즈랩이 자체 AI 영상 도구로 형태가 다른 LED 화면용 아나모픽(착시 입체) 영상을 만들었다고 11/25 밝혔습니다. 9월 국립청주해양과학관 개관식 무대의 평면 LED와 2026 여수세계섬박람회의 피라미드형 LED에 적용했습니다. 아나모픽은 보통 건물 모서리의 꺾인 화면에 쓰지만, 이번에는 꺾인 면이 없는 평면 화면에도 구현했습니다.",
              "src": [
                [
                  "전자신문 (11/25)",
                  "https://www.etnews.com/20261124000420"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "field",
      "outline": "FIELD",
      "solid": "NOTE",
      "desc": "현장 실무 참고 · 용어 풀이",
      "blocks": [
        {
          "kind": "notes",
          "rows": [
            [
              "원가와 판매가",
              "원가(PCB)는 오르고(TrendForce, BOM +2%), 판매가는 내리는(PMA, 북미 ㎡당 -41%) 상황입니다. 견적 시 PCB·전원장치 등 부품별 가격 변동을 확인하십시오."
            ],
            [
              "조달 등록 제품",
              "포유디지탈 등 P1.25~P2.5 실내 전광판이 나라장터에 등록되고 있습니다. 학교·관공서 영업 전 같은 물품분류번호(5512190301) 등록 제품을 비교해 보십시오."
            ],
            [
              "프로젝터 설치",
              "EH-LS7000/LS5000은 투사 거리 1.1~14.7m, 렌즈 시프트 지원입니다. 홈시네마 시공 시 기존 브라켓 위치와 화면 크기를 먼저 맞춰 보십시오."
            ],
            [
              "특이사항 없음",
              "NovaStar·Colorlight 신제품, Logitech 화상회의 신제품. 국제 소식(가격·원가 조사)은 HOT 섹션에 실었습니다."
            ]
          ]
        },
        {
          "kind": "terms",
          "rows": [
            [
              "BOM",
              "Bill of Materials. 제품 하나를 만드는 데 드는 부품 원가 목록."
            ],
            [
              "4층 PCB",
              "전기 배선층이 4겹인 인쇄회로기판. LED 모듈의 기판으로 쓰입니다."
            ],
            [
              "MiP",
              "Micro LED in Package. 미세 LED 칩을 패키지로 감싸 기존 SMD처럼 실장하는 방식."
            ],
            [
              "능동구동(AM)",
              "화소마다 트랜지스터를 두고 개별로 켜고 끄는 방식. 고해상도 화면에 씁니다."
            ],
            [
              "ISO 루멘",
              "국제 표준(ISO 21118) 방식으로 잰 프로젝터 밝기."
            ],
            [
              "옥외광고물 자유표시구역",
              "크기·형태 규제를 풀어 대형 전광판을 허용하는 지정 구역(명동·광화문·해운대 등)."
            ]
          ]
        },
        {
          "kind": "closing",
          "text": "지난 호 전체 목록 보기",
          "url": "../../"
        }
      ]
    }
  ],
  "extraSources": [
    [
      "OLED-Info (11/25) Samsung Display makes its biggest microLED move yet, to acquire a 9.1% stake in ams OSRAM for $230 million",
      "https://www.oled-info.com/samsung-display-makes-its-biggest-microled-move-yet-acquire-91-stake-ams-osram"
    ],
    [
      "e4ds news (11/26) ams OSRAM, Strategic Cooperation with Samsung Display…Samsung Display to Invest 210 Million Euros in Equity Stake",
      "https://www.e4ds.com/sub_view.asp?idx=24233&lang=en"
    ],
    [
      "그린포스트코리아 (11/26) 삼성D·오스람 '동맹'··· '마이크로LED' 날개 달고 \"미래로\"",
      "https://www.greenpostkorea.co.kr/news/articleView.html?idxno=308179"
    ],
    [
      "전자신문 (11/24) 케이시스, 일본 'INTER BEE 2026' 참가… 독자적 LED 기술 경쟁력 과시",
      "https://www.etnews.com/20261124000282"
    ],
    [
      "매일타임즈 (11/27) 디스플레이허브, 시즌 그리팅 공간 연출에 특화된 투명 LED ‘Impression TGM’ 출시",
      "https://press.mtime.co.kr/newsRead.php?no=1048170"
    ],
    [
      "매일경제 (11/26) ㈜아이티유, SCX 2026서 ‘스마트안전통합플랫폼’ 공개",
      "https://www.mk.co.kr/news/business/12219136"
    ],
    [
      "연합뉴스 (11/29) 서울 겨울밤 수놓는 미디어아트…12월부터 79점 전시",
      "https://www.yna.co.kr/amp/view/AKR20261127137600004"
    ],
    [
      "머니투데이 (11/29) '서울라이트 광화문' 특별전시 열린다…미디어아트 79점 공개 - 머니투데이",
      "https://www.mt.co.kr/amp/policy/2026/11/29/2026112911285536259"
    ],
    [
      "바끄로뉴스 (11/26) 여수 밤바다 수놓는 야간 미디어아트 ‘루미다스’, 12월 중 오픈 예정",
      "https://www.baccro.com/news/articleView.html?idxno=67756"
    ],
    [
      "강원일보 (11/26) 강원도의회 교육위, 도교육청 38개 사업 예산 224억원 삭감",
      "https://www.kwnews.co.kr/article/20261126501923"
    ],
    [
      "디일렉 (11/24) '시스코 익스프레스웨이' 취약점 패치에도 뚫렸다",
      "https://www.thelec.kr/news/articleView.html?idxno=65862"
    ],
    [
      "Installation-international (11/25) Dynamo LED Displays wraps BAT meeting room in 360-degree LED",
      "https://www.installation-international.com/case-studies/dynamo-led-displays-wraps-bat-meeting-room-in-360-degree-led"
    ],
    [
      "The Des Moines Register (11/27) RGBshine Unveils Surf X 13 mm Cabinet-Free Flexible LED Module for Curved Architectural and Touring Displays",
      "https://www.desmoinesregister.com/press-release/story/158657/rgbshine-unveils-surf-x-13-mm-cabinet-free-flexible-led-module-for-curved-architectural-and-touring-displays/"
    ],
    [
      "Installation-international (11/23) Sony Crystal LED brings London’s climate future to life at Southbank Centre",
      "https://www.installation-international.com/case-studies/sony-led-and-3d-displays-deployed-at-climate-exhibition-in-london"
    ],
    [
      "Installation-international (11/23) Absen, Leyard and ROE LED screens deployed for Brian Cox tour",
      "https://www.installation-international.com/case-studies/absen-leyard-and-roe-led-screens-deployed-for-brian-cox-tour"
    ],
    [
      "AV Magazine (11/26) Extron systems enable live plastic surgery education",
      "https://www.avinteractive.com/territories-news/europe/extron-systems-enable-live-plastic-surgery-education-26-11-2026/"
    ],
    [
      "Hardware Busters (11/23) Logitech Rally Bar 2 & the New Meeting Room Lineup in Limassol",
      "https://hwbusters.com/peripherals/logitech-rally-bar-2-limassol/"
    ],
    [
      "Installation-international (11/25) LEDX Group expands direct-view LED display portfolio",
      "https://www.installation-international.com/product-news/ledx-group-expands-direct-view-led-display-portfolio"
    ],
    [
      "LEDinside (11/26) [News] Seoul Semiconductor Enables Beyond-OLED Picture Quality with LCD",
      "https://www.ledinside.com/news/2026/11/2026_11_26_05"
    ],
    [
      "Communications Today (11/25) PCB cost hikes push COB, SMD LED display BOM costs up 2% in Q4",
      "https://www.communicationstoday.co.in/pcb-cost-hikes-push-cob-smd-led-display-bom-costs-up-2-in-q4/"
    ]
  ]
};
