"use strict";

// Each entry points to a specific introduction, standard, or practice guide.
const resourceCatalog = `
ibmGen|IBM · 생성형 AI 입문|https://www.ibm.com/think/topics/generative-ai|생성 모델의 정의와 대표 활용 사례를 읽어 보세요.
ibmLLM|IBM · 대규모 언어 모델|https://www.ibm.com/think/topics/large-language-models|토큰 단위 처리와 모델의 학습·응답 과정을 확인하세요.
ibmSLM|IBM · 소형 언어 모델|https://www.ibm.com/think/topics/small-language-models|작은 모델이 쓰이는 환경과 자원상 이점을 비교하세요.
ibmRag|IBM · 검색 증강 생성|https://www.ibm.com/think/topics/retrieval-augmented-generation|검색과 생성 단계가 어떻게 이어지는지 따라가 보세요.
azureRag|Microsoft Learn · RAG 개요|https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview|검색 결과를 답변의 근거로 제공하는 아키텍처를 확인하세요.
ibmMulti|IBM · 멀티모달 AI|https://www.ibm.com/think/topics/multimodal-ai|입력 유형을 통합하는 이유와 활용 사례를 확인하세요.
anthAgents|Anthropic · 에이전트 설계|https://www.anthropic.com/research/building-effective-agents|고정 워크플로와 에이전트의 선택 기준을 비교하세요.
mcpIntro|Microsoft · MCP 입문|https://github.com/microsoft/mcp-for-beginners/blob/main/00-Introduction/README.md|MCP가 해결하는 연결 문제와 기본 용어를 익히세요.
mcpArch|MCP 공식 · 아키텍처 개요|https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture|호스트·클라이언트·서버의 역할을 확인하세요.
ghCopilot|GitHub Docs · Copilot 책임 있는 사용|https://docs.github.com/en/copilot/responsible-use|AI 생성 코드의 검토가 필요한 이유와 기능별 한계를 확인하세요.
nistAI|NIST · 생성형 AI 위험 관리|https://doi.org/10.6028/NIST.AI.600-1|위험 목록에서 환각, 데이터 프라이버시와 지식재산 위험을 찾아보세요.
nistRMF|NIST · AI 위험관리 프레임워크|https://www.nist.gov/itl/ai-risk-management-framework|모델 위험을 식별하고 측정하는 전체 구조를 확인하세요.
c2pa|C2PA · 콘텐츠 출처 표준|https://c2pa.org/|콘텐츠 출처와 변경 이력 인증이 무엇을 확인하는지 살펴보세요.
usCopyright|미국 저작권청 · AI와 저작권|https://www.copyright.gov/ai/|학습 자료와 생성물의 저작권이 별도로 검토되는 이유를 확인하세요. 미국 자료입니다.
nistPrivacy|NIST · 프라이버시 프레임워크|https://www.nist.gov/privacy-framework|수집부터 삭제까지 개인정보 처리 위험을 관리하는 관점을 보세요.
nistDeid|NIST · 비식별화 지침|https://csrc.nist.gov/pubs/sp/800/188/final|직접 식별자 제거 뒤에도 남을 수 있는 재식별 위험을 확인하세요.
ifrService|국제로봇연맹 · 서비스 로봇|https://ifr.org/wr-service-robots|물류·의료 등 서비스 로봇을 목적별로 살펴보세요.
ifrIndustrial|국제로봇연맹 · 산업용 로봇|https://ifr.org/wr-industrial-robots|제조 현장의 로봇 유형과 적용 범위를 읽어 보세요.
ros|ROS 2 Docs · 개념과 문서|https://docs.ros.org/en/jazzy/Concepts.html|센서와 제어 모듈이 분리되어 협력하는 구조를 확인하세요.
rosTopics|ROS 2 Docs · 토픽|https://docs.ros.org/en/jazzy/Tutorials/Beginner-CLI-Tools/Understanding-ROS2-Topics/Understanding-ROS2-Topics.html|발행과 구독이 토픽으로 연결되는 예제를 확인하세요.
nav2|Nav2 Docs · 로봇 이동|https://docs.nav2.org/index.html|위치 추정, 지도, 경로 계획과 제어의 관계를 읽어 보세요.
oshaRobot|미국 OSHA · 산업 로봇 안전|https://www.osha.gov/otm/section-4-safety-hazards/chapter-4|작업과 설치 환경에 따라 보호 방법이 달라지는 이유를 확인하세요.
nistSmart|NIST · 스마트 제조|https://www.nist.gov/programs-projects/modeling-methodology-smart-manufacturing|공정 운영을 분석·설계하는 연구 범위를 살펴보세요.
opencv|OpenCV · 카메라 보정|https://docs.opencv.org/4.x/dc/dbb/tutorial_py_calibration.html|왜곡 보정과 카메라 좌표 계산의 기본을 확인하세요.
awsIot|AWS Docs · IoT Core|https://docs.aws.amazon.com/iot/latest/developerguide/what-is-aws-iot.html|연결된 기기가 데이터를 주고받는 구조를 확인하세요.
awsEdge|AWS · IoT 엣지 설계|https://docs.aws.amazon.com/wellarchitected/latest/iot-lens/iot-edge-computing.html|처리를 게이트웨이 가까이 옮기는 이유를 살펴보세요.
googleEdge|Google AI Edge · LiteRT|https://developers.google.com/edge/litert/overview|기기에서 모델을 실행하는 경로와 지원 하드웨어를 확인하세요.
matter|Connectivity Standards Alliance · Matter|https://csa-iot.org/all-solutions/matter/|스마트홈에서 상호운용성 표준이 해결하는 문제를 확인하세요.
awsCloud|AWS · 클라우드 개념|https://aws.amazon.com/what-is-cloud-computing/|온디맨드 자원 제공과 클라우드 유형을 살펴보세요.
awsResp|AWS · 책임 공유 모델|https://aws.amazon.com/compliance/shared-responsibility-model/|서비스 제공자와 이용자가 보안을 어떻게 나누는지 확인하세요.
ibmEdge|IBM · 엣지 컴퓨팅|https://www.ibm.com/think/topics/edge-computing|중앙 서버 밖에서 처리할 때의 지연·운영 효과를 비교하세요.
ibmDC|IBM · 데이터센터|https://www.ibm.com/think/topics/data-centers|컴퓨팅 자원과 전력·냉각 설비의 역할을 확인하세요.
cisaRansom|CISA · 랜섬웨어 대응 가이드|https://www.cisa.gov/sites/default/files/2025-03/StopRansomware-Guide%20508.pdf|백업, 영향 범위 확인, 복구 계획을 어떻게 준비하는지 읽어 보세요.
nistZT|NIST · 제로 트러스트 아키텍처|https://www.nist.gov/news-events/news/2020/08/zero-trust-architecture-nist-publishes-sp-800-207|네트워크 구역 중심의 접근과 자원 단위 정책의 차이를 확인하세요.
cisaZT|CISA · 제로 트러스트 성숙도|https://www.cisa.gov/sites/default/files/2023-04/CISA_Zero_Trust_Maturity_Model_Version_2_508c.pdf|신원·기기·데이터 영역별 단계적 도입 방식을 살펴보세요.
ftcBreach|미국 FTC · 유출 사고 대응|https://www.ftc.gov/business-guidance/resources/data-breach-response-guide-business|추가 노출을 차단하고 조사하는 순서를 참고하세요. 미국 자료입니다.
msMR|Microsoft Learn · 혼합현실 정의|https://learn.microsoft.com/en-us/windows/mixed-reality/discover/mixed-reality|AR부터 VR까지 실제·가상 환경의 연속선을 확인하세요.
w3cXR|W3C · XR 접근성 요구사항|https://www.w3.org/TR/xaur/|XR에서 이용자에게 필요한 대체 입력과 접근성 선택지를 찾아보세요.
openXR|Khronos · OpenXR|https://www.khronos.org/openxr/|여러 XR 기기와 런타임을 대상으로 하는 표준 API의 역할을 확인하세요.
ibmTwin|IBM · 디지털 트윈|https://www.ibm.com/think/topics/digital-twin|디지털 모델이 실제 데이터와 연결되는 방법을 읽어 보세요.
awsTwin|AWS · 디지털 트윈 개요|https://aws.amazon.com/what-is/digital-twin/|운영과 시뮬레이션의 적용 사례를 살펴보세요.
appleSpatial|Apple Developer · visionOS|https://developer.apple.com/visionos/|시선·손동작과 공간 UI가 어떻게 만나는지 살펴보세요.
ituMeta|ITU · 메타버스 표준화|https://www.itu.int/en/ITU-T/focusgroups/mv/Pages/default.aspx|가상 공간과 아바타 상호운용성 표준 논의를 찾아보세요.
nhtsaAds|미국 NHTSA · 주행 자동화|https://www.nhtsa.gov/vehicle-safety/automated-vehicle-safety|주행 보조, 자동화, 운행 조건과 안전의 관계를 보세요.
nhtsaAssist|미국 NHTSA · 운전자 보조|https://www.nhtsa.gov/vehicle-safety/driver-assistance-technologies|차선 유지, 경고, 제동 지원 기능을 비교하세요.
saeLevels|SAE · 주행 자동화 단계|https://www.sae.org/blog/sae-j3016-update|단계별로 시스템과 운전자의 역할이 바뀌는 점을 읽어 보세요.
nhtsaCrash|미국 NHTSA · 사고 보고|https://www.nhtsa.gov/laws-regulations/standing-general-order-crash-reporting|사고 분석에서 자동화 기능의 작동 기록이 왜 중요한지 보세요. 미국 자료입니다.
usdV2x|미국 교통부 · V2X|https://www.its.dot.gov/research_areas/emerging_tech/htm/ITS_V2X_CommunicationSummit.htm|차량과 교통 인프라가 메시지를 공유하는 목적을 확인하세요.
eclipseSDV|Eclipse Foundation · SDV|https://eclipsesdv.org/|차량 기능을 소프트웨어 중심으로 설계하는 프로젝트를 살펴보세요.
uneceUpdate|UNECE · 차량 소프트웨어 업데이트 관리|https://unece.org/transport/documents/2021/03/standards/un-regulation-no-156-software-update-and-software-update|차량 소프트웨어 업데이트 관리가 안전과 연결되는 이유를 확인하세요.
nistCity|NIST · 스마트 커뮤니티|https://www.nist.gov/news-events/news/2025/04/global-community-technology-challenge-gctc-establishes-online-resource|도시 서비스의 기술 실증과 운영 사례를 살펴보세요.
ieaEV|IEA · 전기차 전망 보고서|https://www.iea.org/reports/global-ev-outlook-2025|전기차와 충전 인프라가 함께 발전하는 흐름을 확인하세요.
doeEV|미국 에너지부 · 전기차 충전 인프라|https://afdc.energy.gov/fuels/electricity-charging-public|충전 방식과 설치 구간의 차이를 찾아보세요.
itfMaas|ITF · 통합 이동 서비스|https://www.itf-oecd.org/public-transport-mobility-service|경로·예약·결제를 연결할 때 이해관계자의 역할을 읽어 보세요.
faaAAM|미국 FAA · 차세대 항공 이동|https://www.faa.gov/aam|항공기 인증과 운영·공역 문제를 살펴보세요.
nasaAAM|NASA · Advanced Air Mobility|https://www.nasa.gov/mission/advanced-air-mobility/|도심을 포함한 차세대 항공 이동의 실증 목표를 읽어 보세요.
ibmAnalytics|IBM · 빅데이터 분석|https://www.ibm.com/think/topics/big-data-analytics|여러 분석 기법이 어떤 질문에 답하는지 확인하세요.
nistData|NIST · 빅데이터 정의|https://www.nist.gov/publications/nist-big-data-interoperability-framework-volume-1-big-data-definitions|데이터의 특성이 저장·분석 설계에 미치는 영향을 읽어 보세요.
ibmBig|IBM · 빅데이터|https://www.ibm.com/think/topics/big-data|3V와 추가 특성이 뜻하는 바를 확인하세요.
googleRec|Google · 추천 시스템 강의|https://developers.google.com/machine-learning/recommendation|후보 생성, 점수화, 재정렬의 역할을 확인하세요.
googleETL|Google Cloud · ETL 입문|https://cloud.google.com/learn/what-is-etl|추출·변환·적재 단계와 파이프라인 용도를 확인하세요.
ibmETL|IBM · ETL과 ELT|https://www.ibm.com/think/topics/etl|변환 위치와 적재 순서가 달라지는 이유를 읽어 보세요.
apacheHadoop|Apache · Hadoop|https://hadoop.apache.org/|HDFS와 MapReduce 등 Hadoop의 구성 요소를 확인하세요.
apacheSpark|Apache · Spark Docs|https://spark.apache.org/docs/latest/|분산 데이터 처리와 스트리밍 기능을 살펴보세요.
apacheKafka|Apache · Kafka 소개|https://kafka.apache.org/intro/|토픽, 파티션, 생산자와 소비자의 역할을 읽어 보세요.
msLake|Microsoft Learn · 데이터 레이크|https://learn.microsoft.com/en-us/azure/architecture/data-guide/scenarios/data-lake|원본·가공 데이터의 여러 보관 계층을 확인하세요.
ibmWarehouse|IBM · 데이터웨어하우스|https://www.ibm.com/think/topics/data-warehouse|데이터 적재와 질의·분석의 관계를 살펴보세요.
ibmMining|IBM · 데이터 마이닝|https://www.ibm.com/think/topics/data-mining|패턴을 발견하는 기법과 목적을 비교하세요.
ibmPredict|IBM · 예측 분석|https://www.ibm.com/think/topics/predictive-analytics|예측 분석이 해결하는 질문과 적용 사례를 확인하세요.
msBI|Microsoft Learn · Power BI|https://learn.microsoft.com/en-us/power-bi/fundamentals/power-bi-overview|데이터 모델, 보고서와 대시보드의 연결을 확인하세요.
ibmViz|IBM · 데이터 시각화|https://www.ibm.com/think/topics/data-visualization|데이터 종류와 질문에 맞춰 표현을 고르는 기준을 확인하세요.
nistChain|NIST · 블록체인 기술 개요|https://csrc.nist.gov/pubs/ir/8202/final|분산원장, 해시, 서명과 합의가 어떻게 맞물리는지 확인하세요.
nistChainIntro|NIST · 블록체인 소개|https://www.nist.gov/information-technology/blockchain|분산 원장의 적용 범위와 연구 주제를 살펴보세요.
nistDsig|NIST · 전자서명 표준|https://csrc.nist.gov/pubs/fips/186-5/final|전자서명 표준이 검증하려는 성질과 키 역할을 읽어 보세요.
ethPOS|Ethereum Docs · 지분 증명|https://ethereum.org/en/developers/docs/consensus-mechanisms/pos/|검증자, 예치 지분과 벌칙의 역할을 확인하세요.
ethContracts|Ethereum Docs · 스마트 컨트랙트|https://ethereum.org/en/developers/docs/smart-contracts/|거래가 코드를 호출해 상태를 바꾸는 방식을 살펴보세요.
ethDapp|Ethereum Docs · DApp|https://ethereum.org/en/developers/docs/dapps/|앱 화면과 분산된 백엔드의 역할을 각각 확인하세요.
ethNFT|Ethereum · NFT|https://ethereum.org/en/nft/|토큰 식별자와 연결된 권리나 콘텐츠의 관계를 읽어 보세요.
w3cDID|W3C · DID Core|https://www.w3.org/TR/did-core/|DID 식별자와 DID 문서, 검증 방법의 차이를 확인하세요.
w3cVC|W3C · 검증 가능한 자격증명|https://www.w3.org/TR/vc-data-model-2.0/|발급자와 보유자, 검증자가 주고받는 정보를 확인하세요.
ethScaling|Ethereum Docs · 확장 전략|https://ethereum.org/en/developers/docs/scaling/|레이어 2 등 여러 확장 방식이 나누어 맡는 기능을 확인하세요.
ethRollup|Ethereum Docs · 롤업|https://ethereum.org/en/developers/docs/scaling/optimistic-rollups/|오프체인 실행과 기본 체인 검증이 어떻게 연결되는지 살펴보세요.
gs1Epcis|GS1 · EPCIS|https://support.gs1.org/support/solutions/articles/43000755325-what-is-electronic-product-code-information-services-epcis-|품목의 시간·장소·인계 이벤트를 조직 간 공유하는 표준을 확인하세요.
bisMoney|BIS · 미래 통화 시스템|https://www.bis.org/publications/aer-2022/future-monetary-system|민간 토큰·중앙은행 화폐와 지급 시스템을 비교하세요.
fedStable|미국 연준 · 지급형 스테이블코인|https://www.federalreserve.gov/econres/notes/feds-notes/payment-stablecoins-and-cross-border-payments-benefits-and-implications-for-monetary-policy-implementation-20260330.html|해외 지급에서의 기대 효과와 상환·운영 조건을 살펴보세요.
bisCBDC|BIS · CBDC 시스템 설계|https://www.bis.org/publications/central-bank-digital-currencies-system-design|소매 CBDC를 설계할 때 프라이버시, 보안과 오프라인 동작을 어떻게 다루는지 읽어 보세요.
emvToken|EMVCo · 결제 토큰화|https://www.emvco.com/emv-technologies/payment-tokenisation/|카드 번호를 대체하는 결제 토큰의 역할을 보세요.
obisOpen|Open Banking UK · 오픈뱅킹 표준|https://standards.openbanking.org.uk/|API·접근 범위와 동의 구조를 확인하세요.
cfpbData|미국 CFPB · 개인 금융 데이터|https://www.consumerfinance.gov/personal-financial-data-rights/|이용자 승인과 데이터 이동 권리의 적용 구조를 살펴보세요. 미국 자료입니다.
krMyData|금융위원회 · 금융 마이데이터|https://www.fsc.go.kr/no010101/87585|국내 금융 마이데이터의 개념과 이용 구조를 확인하세요.
bisFintech|BIS · 핀테크 자료|https://www.bis.org/about/innovation-hub/overview|비대면 금융, 대안 데이터와 감독 기술의 연구 주제를 살펴보세요.
fatfID|FATF · 디지털 신원 확인|https://www.fatf-gafi.org/en/publications/Financialinclusionandnpoissues/Digital-identity-guidance.html|비대면 확인에서 신원 증명이 갖춰야 하는 신뢰 조건을 보세요.
secRobo|미국 SEC · 자동화 투자 도구|https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-45|투자자 설문, 수수료, 자동화 도구의 한계를 확인하세요.
ibmAnomaly|IBM · 이상 탐지|https://www.ibm.com/think/topics/anomaly-detection|정상에서 벗어난 사례를 찾는 방법과 오탐을 살펴보세요.
ethDeFi|Ethereum · 탈중앙화 금융|https://ethereum.org/en/defi/|지갑·스마트 컨트랙트가 교환·대출에 쓰이는 방식을 보세요.
nistQuantum|NIST · 양자컴퓨팅|https://www.nist.gov/quantum-information-science/quantum-computing-explained|중첩과 간섭을 이용하는 방식 및 가능 범위를 읽어 보세요.
ibmQuantum|IBM · 양자컴퓨팅 개요|https://www.ibm.com/think/topics/quantum-computing|큐비트·양자 회로와 응용 분야를 살펴보세요.
nistPQC|NIST · 양자내성암호|https://csrc.nist.gov/projects/post-quantum-cryptography|고전 컴퓨터에서 실행되는 양자내성 표준의 범위를 확인하세요.
etsiQKD|ETSI · 양자 키 분배|https://www.etsi.org/technical-groups/qkd/|물리 링크로 키를 분배하는 기법과 요구 조건을 확인하세요.
googleTPU|Google Cloud · TPU|https://docs.cloud.google.com/tpu/docs/intro-to-tpu|신경망 행렬 연산에 맞춘 가속기 설계를 확인하세요.
itu6g|ITU · IMT-2030 요구사항|https://www.itu.int/hub/2026/03/imt-2030-technical-requirements-for-the-6g-future/|차세대 통신의 기술 요구와 사용 사례 논의를 확인하세요.
ituIMT|ITU · IMT-2030 표준화|https://www.itu.int/en/itu-r/study-groups/rsg5/rwp5d/imt-2030/pages/default.aspx|요구사항과 표준화의 단계가 어떻게 다른지 살펴보세요.
esaOrbits|ESA · 위성 궤도의 종류|https://www.esa.int/articles/about-us/directorates/space-transportation/types-of-orbits|저궤도와 정지궤도의 높이 및 운용 특성을 비교하세요.
ituNTN|ITU · 위성 무선 인터페이스|https://www.itu.int/rec/R-REC-M.2177/en|비지상 통신이 이동통신 표준과 연결되는 사례를 확인하세요.
gsfSCI|Green Software Foundation · 소프트웨어 탄소 집약도|https://sci.greensoftware.foundation/|전력·기기·처리량을 함께 고려하는 지표 계산법을 확인하세요.
ieaEnergy|IEA · 에너지와 AI|https://www.iea.org/reports/energy-and-ai|AI의 전력 수요와 데이터센터 운영의 영향을 살펴보세요.
doeGrid|미국 에너지부 · 스마트그리드|https://www.energy.gov/oe/grid-modernization-and-smart-grid|전력망에 자동화·계량·통신을 결합하는 목적을 확인하세요.
googleML|Google · 머신러닝 집중 강의|https://developers.google.com/machine-learning/crash-course|학습·예측·검증의 역할과 모델을 고르는 기본 기준을 살펴보세요.
googleNN|Google · 신경망|https://developers.google.com/machine-learning/crash-course/neural-networks|은닉층과 활성화 함수가 모델 표현을 바꾸는 방식을 읽어 보세요.
googleAttention|Google Research · Attention Is All You Need|https://research.google/pubs/attention-is-all-you-need/|트랜스포머 논문의 기본 구조와 기여를 확인하세요.
hfTransformer|Hugging Face · 트랜스포머의 동작|https://huggingface.co/learn/llm-course/chapter1/4|인코더와 디코더에서 어텐션을 사용하는 방법을 살펴보세요.
hfTokenizer|Hugging Face · 토크나이저|https://huggingface.co/learn/llm-course/chapter6/1|문자열을 모델 입력에 사용하는 단위로 변환하는 이유를 알아보세요.
googleEmb|Google · 임베딩|https://developers.google.com/machine-learning/crash-course/embeddings|입력을 벡터로 표현하면 검색과 유사도 계산에 왜 도움이 되는지 살펴보세요.
hfFine|Hugging Face · 파인튜닝|https://huggingface.co/docs/transformers/main/training|사전학습된 모델을 새로운 과제에 맞추는 학습 단계를 확인하세요.
openPrompt|OpenAI · 프롬프트 설계|https://developers.openai.com/api/docs/guides/prompt-engineering|요구·출력 형식·자료의 관계를 구조화하는 방법을 알아보세요.
openOptimize|OpenAI · 모델 최적화|https://developers.openai.com/api/docs/guides/model-optimization|평가, 프롬프트 개선, 파인튜닝을 어떤 순서로 검토하는지 보세요.
openEval|OpenAI · 평가 기반 프롬프트 개선|https://developers.openai.com/api/docs/guides/prompt-optimizer|대표 표본과 채점 기준으로 답변을 개선하는 기본 과정을 보세요.
googleMetrics|Google · 정확도·정밀도·재현율|https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall|정밀도와 재현율의 분모, 임계값에 따른 차이를 확인하세요.
googleFit|Google · 일반화와 과적합|https://developers.google.com/machine-learning/crash-course/overfitting|검증용 데이터와 과적합이 무엇인지 읽어 보세요.
googleOps|Google Cloud · MLOps|https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning|모델과 데이터를 재현하고 평가한 뒤 배포하는 흐름을 확인하세요.
googleMonitor|Google Cloud · 모델 모니터링|https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/model-monitoring/overview|학습 데이터와 운영 입력의 분포 변화에 어떤 신호를 쓰는지 보세요.
owaspLLM|OWASP · 프롬프트 인젝션|https://genai.owasp.org/llm2026/llm012026-prompt-injection/|도구 권한 제한, 입력 분리, 사람 검토 등 예방·완화 원칙을 확인하세요.
nistExplain|NIST · 설명 가능한 AI의 네 원칙|https://www.nist.gov/publications/four-principles-explainable-artificial-intelligence|설명이 이해 가능하고 근거에 충실해야 하는 이유를 보세요.
nistCIA|NIST · 기밀성·무결성·가용성|https://csrc.nist.gov/glossary/term/confidentiality_integrity_availability|각 항목이 보호하는 목적을 구분해 읽어 보세요.
nistCSF|NIST · 사이버보안 프레임워크|https://www.nist.gov/cyberframework|보호·탐지·대응·복구가 조직의 관리와 연결되는 방식을 보세요.
owaspPassword|OWASP · 비밀번호 저장|https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html|솔트와 비밀번호 전용 해시를 사용해야 하는 이유를 확인하세요.
mdnTLS|MDN · TLS|https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Transport_Layer_Security|인증과 전송 보호의 범위를 살펴보세요.
owaspTLS|OWASP · TLS 보호 구성|https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html|서비스의 HTTPS 설정에서 확인할 항목을 읽어 보세요.
owaspAuthn|OWASP · 인증|https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html|신원 확인과 로그인 보호, 오류 처리 원칙을 살펴보세요.
owaspAuthz|OWASP · 인가|https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html|기본 거부, 최소 권한, 자원별 검증 원칙을 확인하세요.
nistAuthn|NIST · 인증 수단 관리|https://csrc.nist.gov/pubs/sp/800/63/B/4/final|인증 요소와 피싱 저항성, 복구를 각각 어떻게 다루는지 보세요.
fidoPasskey|FIDO Alliance · 패스키|https://fidoalliance.org/passkeys/|서비스와 연결된 공개키 자격증명의 인증 방식을 살펴보세요.
owaspSession|OWASP · 세션 관리|https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html|세션 발급, 쿠키 전송, 만료와 로그아웃의 역할을 확인하세요.
ietfJWT|IETF · JWT 표준|https://www.rfc-editor.org/rfc/rfc7519|토큰 클레임과 무결성 보호 또는 암호화 적용 방식을 확인하세요.
owaspXSS|OWASP · XSS 방어|https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html|문맥별 출력 처리와 안전한 DOM API를 중심으로 읽어 보세요.
owaspCSRF|OWASP · CSRF 방어|https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html|CSRF 토큰과 SameSite 쿠키의 방어 범위를 비교하세요.
mdnCookies|MDN · Set-Cookie|https://developer.mozilla.org/ko/docs/Web/HTTP/Reference/Headers/Set-Cookie|HttpOnly, Secure, SameSite가 각각 무엇을 제어하는지 보세요.
mdnCORS|MDN · CORS|https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS|단순 요청과 사전 요청, 자격 증명이 있는 요청을 구분해 읽어 보세요.
mdnOrigin|MDN · 동일 출처 정책|https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Same-origin_policy|출처를 결정하는 기준과 브라우저 제한 범위를 확인하세요.
owaspSQL|OWASP · SQL 삽입 방어|https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html|파라미터 바인딩과 허용 목록, 최소 권한을 중심으로 읽어 보세요.
awsIAM|AWS · IAM 보안 모범 사례|https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html|단기 자격증명과 역할별 최소 권한 관리 사례를 확인하세요.
nistSSDF|NIST · 보안 개발 프레임워크|https://csrc.nist.gov/pubs/sp/800/218/final|개발·빌드·배포에서 소프트웨어 무결성을 보호하는 활동을 확인하세요.
cisaSBOM|CISA · 오픈소스 공급망과 SBOM|https://www.cisa.gov/sites/default/files/2024-08/ESF_SECURING_THE_SOFTWARE_SUPPLY_CHAIN%20RECOMMENDED%20PRACTICES%20FOR%20MANAGING%20OPEN%20SOURCE%20SOFTWARE%20AND%20SOFTWARE%20BILL%20OF%20MATERIALS_508.pdf|SBOM이 공급망의 가시성을 확보하는 방식을 살펴보세요.
owaspLogging|OWASP · 로깅|https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html|어떤 보안 이벤트를 기록하고 어떤 민감 정보를 제외해야 하는지 확인하세요.
nistIncident|NIST · 사고 대응 권고|https://csrc.nist.gov/pubs/sp/800/61/r3/final|대응 준비, 사고 범위 확인, 영향 완화와 복구를 확인하세요.
cisaDDoS|CISA · DDoS 대응 안내|https://www.cisa.gov/sites/default/files/publications/understanding-and-responding-to-ddos-attacks_508c.pdf|트래픽 급증에 대한 관측과 서비스 수준 대응을 읽어 보세요.
awsShield|AWS · DDoS 대응 개요|https://aws.amazon.com/shield/|네트워크와 애플리케이션에서 가용성을 보호하는 방식을 보세요.
`;
const resources = Object.fromEntries(resourceCatalog.trim().split("\n").map((line) => {
  const [id, title, url, use] = line.split("|");
  return [id, { title, url, use }];
}));
