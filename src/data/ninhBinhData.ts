export type DestinationCategory = 'all' | 'heritage' | 'history' | 'ecology';

export interface DestinationItem {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<DestinationCategory, 'all'>;
  categoryLabel: string;
  location: string;
  shortDesc: string;
  image?: string;
  artworkKey:
    | 'trang_an'
    | 'tam_coc'
    | 'hoa_lu'
    | 'bai_dinh'
    | 'hang_mua'
    | 'cuc_phuong'
    | 'van_long'
    | 'thung_nham';
  historyAndCulture: string;
  highlights: string[];
  activities: string[];
  bestTime: string;
  travelTips: string;
  mapsQuery: string;
  coordinatesLabel: string;
}

export interface DishItem {
  id: string;
  name: string;
  origin: string;
  shortDesc: string;
  image?: string;
  artworkKey:
    | 'thit_de'
    | 'com_chay'
    | 'nem_yen_mac'
    | 'goi_ca_nhech'
    | 'dua_dong_giao'
    | 'mien_luon';
  originAndFeatures: string;
  flavorProfile: string;
  howToEnjoy: string;
  famousArea: string;
  recommendedPlaces: {
    name: string;
    address: string;
    note: string;
  }[];
}

export interface CultureChapter {
  id: string;
  index: string;
  title: string;
  kicker: string;
  lead: string;
  body: string[];
  quote: string;
  quoteSource: string;
  facts: { label: string; value: string }[];
  image: string;
  caption: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: { key: 'A' | 'B' | 'C' | 'D'; text: string }[];
  correctKey: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

export interface ItineraryStep {
  id: string;
  period: string;
  timeRange: string;
  title: string;
  description: string;
  targetType: 'destination' | 'dish';
  targetId: string;
  targetLabel: string;
  image?: string;
}

export const DESTINATIONS: DestinationItem[] = [
  {
    id: 'trang-an',
    name: 'Quần thể danh thắng Tràng An',
    subtitle: 'Di sản Văn hóa và Thiên nhiên Thế giới UNESCO',
    category: 'heritage',
    categoryLabel: 'Di sản & Hang động',
    location: 'Phường Tây Hoa Lư & vùng phụ cận, Ninh Bình',
    shortDesc:
      'Hệ thống núi đá vôi karst hàng trăm triệu năm tuổi ôm trọn dòng sông Sào Khê xanh biếc, nối liền bởi các hang động xuyên thủy kỳ ảo.',
    image: '/src/assets/images/hero_trang_an_1796195877198.jpg',
    artworkKey: 'trang_an',
    historyAndCulture:
      'Được UNESCO ghi danh là Di sản Văn hóa và Thiên nhiên Thế giới kép đầu tiên tại Đông Nam Á vào năm 2014. Tràng An không chỉ sở hữu giá trị địa chất – địa mạo karst tháp nổi bật mà còn lưu giữ dấu tích cư trú của người tiền sử cách đây hơn 30.000 năm cùng không gian bảo vệ kinh thành Hoa Lư xưa.',
    highlights: [
      'Gần 50 hang động xuyên thủy nối liền hơn 30 thung nước tĩnh lặng (Hang Tối, Hang Sáng, Hang Nấu Rượu).',
      'Các di tích tâm linh cổ kính ẩn mình bên sườn núi như Đền Trình, Phủ Khống, Đền Trần, Hành cung Vũ Lâm.',
      'Hệ sinh thái rừng trên núi đá vôi và vùng đất ngập nước đa dạng sinh học cao.'
    ],
    activities: [
      'Ngồi thuyền nan chèo tay theo 3 tuyến tham quan chính (từ 2,5 đến 3,5 giờ).',
      'Khám phá các hang động đá vôi tự nhiên với nhũ đá muôn hình vạn trạng.',
      'Dâng hương và tìm hiểu lịch sử tại Hành cung Vũ Lâm, Đền Trình.'
    ],
    bestTime:
      'Tháng 1 – 3 âm lịch (mùa lễ hội, thời tiết mát mẻ) hoặc tháng 5 – 6 (mùa hoa súng và nắng vàng rực rỡ trên mặt sông).',
    travelTips:
      'Nên đi thuyền vào buổi sáng sớm (7h30 – 9h00) để tận hưởng không gian yên tĩnh, tránh nắng gắt. Mang theo mũ rộng vành, nước uống và mặc trang phục lịch sự khi vào đền phủ.',
    mapsQuery: 'Quan the danh thang Trang An Ninh Binh',
    coordinatesLabel: '20.2506° N, 105.9378° E'
  },
  {
    id: 'tam-coc-bich-dong',
    name: 'Tam Cốc – Bích Động',
    subtitle: 'Vịnh Hạ Long trên cạn giữa lòng đồng bằng',
    category: 'heritage',
    categoryLabel: 'Di sản & Hang động',
    location: 'Khu vực Tam Cốc – Bích Động, Hoa Lư, Ninh Bình',
    shortDesc:
      'Nổi tiếng với dòng sông Ngô Đồng uốn lượn qua những cánh đồng lúa bát ngát và ba hang động tự nhiên: Hang Cả, Hang Hai, Hang Ba.',
    image: '/src/assets/images/tam_coc_ngo_dong_1796196658314.jpg',
    artworkKey: 'tam_coc',
    historyAndCulture:
      'Tam Cốc (nghĩa là ba hang) cùng ngôi chùa cổ Bích Động gắn liền với lịch sử thời Hậu Lê và nhà Trần. Chùa Bích Động được mệnh danh là "Nam thiên đệ nhị động" (động đẹp thứ nhì trời Nam), xây dựng theo lối kiến trúc "Tam" tựa vào sườn núi đá Ngũ Nhạc Sơn.',
    highlights: [
      'Trải nghiệm thuyền nan dọc sông Ngô Đồng qua Hang Cả (dài 127m), Hang Hai và Hang Ba.',
      'Sắc vàng óng ánh của những thửa ruộng lúa hai bên bờ sông vào mùa thu hoạch.',
      'Chùa Bích Động cổ kính với Ba tầng chùa: Chùa Hạ, Chùa Trung và Chùa Thượng.'
    ],
    activities: [
      'Đi thuyền ngắm cảnh sông Ngô Đồng và nét đặc trưng chèo thuyền bằng chân của người dân địa phương.',
      'Đạp xe xuyên qua các làng quê yên bình dẫn vào cổng chùa Bích Động.',
      'Chụp ảnh toàn cảnh đồng lúa bên chân núi đá vôi.'
    ],
    bestTime:
      'Cuối tháng 5 – đầu tháng 6 khi lúa chín vàng rực rỡ hai bên sông Ngô Đồng, hoặc tháng 2 – 4 tiết trời dịu nhẹ.',
    travelTips:
      'Kết hợp đạp xe buổi chiều từ bến thuyền Tam Cốc sang chùa Bích Động (khoảng 2km đường phẳng, rất đẹp). Nên chuẩn bị ô hoặc áo chống nắng khi đi thuyền giữa trưa.',
    mapsQuery: 'Tam Coc Bich Dong Ninh Binh',
    coordinatesLabel: '20.2156° N, 105.9317° E'
  },
  {
    id: 'co-do-hoa-lu',
    name: 'Cố đô Hoa Lư',
    subtitle: 'Kinh đô đầu tiên của nhà nước phong kiến tập quyền Việt Nam',
    category: 'history',
    categoryLabel: 'Lịch sử & Tâm linh',
    location: 'Trường Yên, Hoa Lư, Ninh Bình',
    shortDesc:
      'Kinh đô của nước Đại Cồ Việt thế kỷ X gắn liền với ba triều đại Đinh – Tiền Lê – Lý, nơi lưu giữ đền thờ vua Đinh Tiên Hoàng và vua Lê Đại Hành.',
    image: '/src/assets/images/hoa_lu_heritage_1796195877555.jpg',
    artworkKey: 'hoa_lu',
    historyAndCulture:
      'Năm 968, Đinh Bộ Lĩnh dẹp loạn 12 sứ quân, thống nhất đất nước, lên ngôi Hoàng đế đặt quốc hiệu Đại Cồ Việt và chọn Hoa Lư làm kinh đô. Địa thế núi non bao bọc như bức tường thành tự nhiên đã giúp kinh đô Hoa Lư đứng vững qua 42 năm lịch sử hào hùng (968 – 1010) trước khi vua Lý Thái Tổ dời đô về Thăng Long.',
    highlights: [
      'Đền thờ Vua Đinh Tiên Hoàng với Long Sàng đá nguyên khối chạm khắc tinh xảo.',
      'Đền thờ Vua Lê Đại Hành lưu giữ nhiều hiện vật gỗ, đá quý giá thế kỷ XVII.',
      'Chùa Nhất Trụ với cột kinh Phật bằng đá hơn 1.000 năm tuổi và sông Sào Khê lịch sử.'
    ],
    activities: [
      'Tham quan khu di tích đền Vua Đinh, đền Vua Lê và tìm hiểu về lịch sử nước Đại Cồ Việt.',
      'Leo núi Mã Yên ngắm nhìn toàn cảnh thung lũng Trường Yên.',
      'Tham dự Lễ hội Hoa Lư diễn ra vào đầu tháng 3 âm lịch hằng năm.'
    ],
    bestTime:
      'Quanh năm; đặc biệt trang trọng và náo nhiệt vào tháng 3 âm lịch (mùng 8 – 10/3 âm lịch) dịp Lễ hội truyền thống Cố đô Hoa Lư.',
    travelTips:
      'Mặc trang phục kín đáo, trang nghiêm khi vào khu vực đền thờ. Du khách và học sinh có thể thuê thuyết minh viên tại cổng để nghe trọn vẹn các câu chuyện lịch sử triều Đinh – Tiền Lê.',
    mapsQuery: 'Co do Hoa Lu Ninh Binh',
    coordinatesLabel: '20.2856° N, 105.9073° E'
  },
  {
    id: 'chua-bai-dinh',
    name: 'Chùa Bái Đính',
    subtitle: 'Quần thể kiến trúc Phật giáo quy mô bậc nhất Đông Nam Á',
    category: 'history',
    categoryLabel: 'Lịch sử & Tâm linh',
    location: 'Gia Sinh, Ninh Bình',
    shortDesc:
      'Quần thể chùa nổi tiếng kết hợp hài hòa giữa chùa cổ Bái Đính ngàn năm tuổi và khu chùa mới với kiến trúc đồ sộ, không gian thanh tịnh.',
    image: '/src/assets/images/bai_dinh_pagoda_1796196658743.jpg',
    artworkKey: 'bai_dinh',
    historyAndCulture:
      'Vùng núi Bái Đính gắn với tên tuổi Thiền sư Nguyễn Minh Không thời Lý. Quần thể bao gồm khu chùa cổ nằm trên sườn núi đá vôi (với động Sáng, động Tối, giếng Ngọc) và khu chùa mới được xây dựng từ năm 2003, trở thành trung tâm văn hóa tâm linh lớn của Việt Nam.',
    highlights: [
      'Hành lang La Hán dài nhất châu Á với 500 pho tượng đá nguyên khối chạm khắc tinh xảo.',
      'Bảo tháp cao 13 tầng, Điện Tam Thế và Điện Pháp Chủ với tượng Phật bằng đồng dát vàng.',
      'Khu chùa cổ Bái Đính trầm mặc trên đỉnh núi với không gian hang động linh thiêng.'
    ],
    activities: [
      'Đi xe điện và tản bộ chiêm bái các công trình kiến trúc gỗ lim, đá xanh Ninh Bình.',
      'Lên tầng cao nhất của Bảo tháp để ngắm toàn cảnh vùng núi Gia Viễn – Tràng An.',
      'Chinh phục 300 bậc đá lên khu chùa cổ Bái Đính và giếng Ngọc.'
    ],
    bestTime:
      'Tháng 1 – 3 âm lịch vào mùa lễ hội đầu xuân hoặc buổi chiều mát các ngày trong tuần để tránh đông đúc.',
    travelTips:
      'Khuôn viên chùa rất rộng (hơn 500 ha), bạn nên đi giày thể thao đế êm và sử dụng vé xe điện trung chuyển. Giữ trật tự và ăn mặc lịch sự trong không gian thờ tự.',
    mapsQuery: 'Chua Bai Dinh Ninh Binh',
    coordinatesLabel: '20.2738° N, 105.8648° E'
  },
  {
    id: 'hang-mua',
    name: 'Hang Múa',
    subtitle: 'Đỉnh Ngọa Long – Tọa độ ngắm toàn cảnh Tam Cốc đẹp nhất',
    category: 'heritage',
    categoryLabel: 'Di sản & Hang động',
    location: 'Thôn Khê Đầu Hạ, Hoa Lư, Ninh Bình',
    shortDesc:
      'Nổi bật với gần 500 bậc đá trắng uốn lượn dẫn lên đỉnh núi Ngọa Long, mở ra góc nhìn 360 độ xuống cánh đồng lúa và sông Ngô Đồng.',
    image: '/src/assets/images/hang_mua_tam_coc_1796195876854.jpg',
    artworkKey: 'hang_mua',
    historyAndCulture:
      'Theo truyền thuyết dân gian, khi vua Trần dời về vùng Hoa Lư lập Am Thái Vi thường đến hang dưới chân núi này nghe các cung tần mỹ nữ múa hát, vì thế dân gian gọi là Hang Múa. Ngọn núi phía trên mang dáng rồng nằm nên có tên là núi Ngọa Long.',
    highlights: [
      'Con đường 486 bậc đá mô phỏng theo dáng Vạn Lý Trường Thành thu nhỏ dẫn lên hai đỉnh núi.',
      'Tượng rồng đá uy nghi uốn lượn trên sống lưng đỉnh Ngọa Long hướng về Tam Cốc.',
      'Đầm sen rộng lớn dưới chân núi nở rộ vào mùa hè.'
    ],
    activities: [
      'Leo 486 bậc đá chinh phục đỉnh Ngọa Long và tháp nhỏ trên đỉnh núi.',
      'Ngắm bình minh hoặc hoàng hôn buông xuống trên cánh đồng Tam Cốc.',
      'Dạo bước cầu gỗ giữa đầm sen Hang Múa vào tháng 5 – 7.'
    ],
    bestTime:
      'Sáng sớm (5h30 – 8h00) hoặc chiều muộn (16h00 – 17h45) để có ánh sáng dịu đẹp và không bị nắng gắt khi leo bậc đá.',
    travelTips:
      'Chuẩn bị giày thể thao có độ bám tốt, mang theo chai nước nhỏ vì bậc đá khá dốc. Nên gửi xe đúng bãi chính thức của khu du lịch trước cổng.',
    mapsQuery: 'Hang Mua Ninh Binh',
    coordinatesLabel: '20.2314° N, 105.9369° E'
  },
  {
    id: 'cuc-phuong',
    name: 'Vườn quốc gia Cúc Phương',
    subtitle: 'Vườn quốc gia đầu tiên của Việt Nam',
    category: 'ecology',
    categoryLabel: 'Sinh thái & Thiên nhiên',
    location: 'Nho Quan, Ninh Bình (giáp Hòa Bình & Thanh Hóa)',
    shortDesc:
      'Khu rừng nguyên sinh nhiệt đới rộng hơn 22.000 ha với những cây cổ thụ ngàn năm tuổi, động Người Xưa và mùa bướm trắng kỳ diệu.',
    image: '/src/assets/images/cuc_phuong_forest_1796196659074.jpg',
    artworkKey: 'cuc_phuong',
    historyAndCulture:
      'Được thành lập năm 1962, Cúc Phương là vườn quốc gia đầu tiên của Việt Nam. Nơi đây không chỉ là kho báu đa dạng sinh học với hơn 2.200 loài thực vật và hàng trăm loài thú, chim quý hiếm mà còn có Động Người Xưa – di chỉ khảo cổ học của người tiền sử cách đây khoảng 7.500 năm.',
    highlights: [
      'Cây Chò chỉ ngàn năm cao tới 45m và cây Đăng cổ thụ khổng lồ giữa rừng sâu.',
      'Trung tâm Cứu hộ Linh trưởng Nguy cấp (EPRC) bảo tồn loài Voọc mông trắng quý hiếm.',
      'Mùa bướm rừng nở rộ từ cuối tháng 4 đến tháng 5 tạo nên khung cảnh như cổ tích.'
    ],
    activities: [
      'Trekking xuyên rừng nguyên sinh thăm cây Chò ngàn năm và Động Người Xưa.',
      'Tham quan Trung tâm Cứu hộ Linh trưởng, Bảo tàng Cúc Phương.',
      'Ngắm đom đóm ban đêm (vào mùa hè) hoặc đạp xe dưới tán rừng.'
    ],
    bestTime:
      'Tháng 12 – tháng 5 (mùa khô, ít mưa, đường rừng khô ráo; đặc biệt cuối tháng 4 – tháng 5 là mùa bướm).',
    travelTips:
      'Mang theo giày đi bộ kín mũi, áo dài tay, thuốc chống côn trùng và giữ vệ sinh tuyệt đối, không xả rác hay hái hoa bẻ cành trong rừng.',
    mapsQuery: 'Vuon quoc gia Cuc Phuong Ninh Binh',
    coordinatesLabel: '20.3490° N, 105.6033° E'
  },
  {
    id: 'dam-van-long',
    name: 'Đầm Vân Long',
    subtitle: 'Vịnh không sóng – Khu bảo tồn đất ngập nước lớn nhất Bắc Bộ',
    category: 'ecology',
    categoryLabel: 'Sinh thái & Thiên nhiên',
    location: 'Gia Vân, Gia Viễn, Ninh Bình',
    shortDesc:
      'Mặt nước phẳng lặng như tấm gương khổng lồ soi bóng núi Mèo Cào, nơi cư trú tự nhiên của loài Voọc mông trắng đặc hữu quý hiếm.',
    image: '/src/assets/images/van_long_wetland_culture_1796195879275.jpg',
    artworkKey: 'van_long',
    historyAndCulture:
      'Đầm Vân Long được hình thành sau khi đắp tuyến đê ngăn lũ sông Đáy, tạo nên vùng đất ngập nước rộng gần 3.500 ha. Đây là khu bảo tồn thiên nhiên đạt hai kỷ lục Việt Nam: nơi có số lượng cá thể Voọc mông trắng nhiều nhất và là bức tranh tự nhiên lớn nhất trên vách núi (núi Mèo Cào).',
    highlights: [
      'Mặt nước trong vắt không gợn sóng, có thể nhìn thấy lớp rong rêu dưới đáy đầm.',
      'Cơ hội quan sát đàn Voọc mông trắng leo trên vách đá vôi vào sáng sớm hoặc chiều muộn.',
      'Hang Cá, Hang Bóng, Hang Chanh mang vẻ đẹp hoang sơ yên bình.'
    ],
    activities: [
      'Ngồi thuyền nan lướt nhẹ trên mặt nước phẳng lặng ngắm chim nước và núi đá.',
      'Quan sát động vật hoang dã bằng ống nhòm tại chân núi Hoàng Quyển.',
      'Chụp ảnh hoàng hôn phản chiếu trên mặt đầm tĩnh lặng.'
    ],
    bestTime:
      'Quanh năm; đẹp nhất vào buổi chiều tà (15h30 – 17h30) khi đàn cò, diệc bay về tổ và Voọc mông trắng xuất hiện trên sườn đá.',
    travelTips:
      'Giữ giọng nói nhỏ nhẹ khi ngồi thuyền để không làm động vật hoang dã hoảng sợ. Mùa hè đầm có thêm hoa sen nở rất đẹp.',
    mapsQuery: 'Dam Van Long Gia Vien Ninh Binh',
    coordinatesLabel: '20.3822° N, 105.8758° E'
  },
  {
    id: 'vuon-chim-thung-nham',
    name: 'Vườn chim Thung Nham',
    subtitle: 'Bản giao hưởng thiên nhiên của hàng chục nghìn cánh chim',
    category: 'ecology',
    categoryLabel: 'Sinh thái & Thiên nhiên',
    location: 'Thôn Hải Nham, Hoa Lư, Ninh Bình',
    shortDesc:
      'Khu du lịch sinh thái nằm sâu trong thung lũng đá vôi, nơi hàng chục loài chim như cò, vạc, giang sen, le le về làm tổ mỗi chiều.',
    image: '/src/assets/images/thung_nham_birds_1796196660293.jpg',
    artworkKey: 'thung_nham',
    historyAndCulture:
      'Thung Nham là sự kết hợp hài hòa giữa rừng nhiệt đới trên dãy núi đá vôi với hệ thống đầm nước tự nhiên yên tĩnh, ít chịu tác động tiếng ồn. Nhờ nguồn thức ăn dồi dào và sự bảo vệ nghiêm ngặt, nơi đây trở thành ngôi nhà chung của khoảng 40 loài chim với hàng chục nghìn cá thể.',
    highlights: [
      'Đảo Chim – nơi từng đàn cò trắng, vạc, diệc bay rợp trời vào lúc hoàng hôn.',
      'Động Vái Giời, Hang Bụt với những khối nhũ đá lung linh kỳ bí.',
      'Cây Đa di chuyển độc đáo và miệt vườn cây ăn quả theo mùa.'
    ],
    activities: [
      'Đi thuyền ngắm vườn chim vào khoảng 16h30 – 18h00 khi chim bay về tổ.',
      'Khám phá Hang Bụt bằng thuyền và leo bậc đá lên Động Vái Giời.',
      'Dã ngoại, chụp ảnh trong khu vườn hoa và thung lũng sinh thái.'
    ],
    bestTime:
      'Mùa thu và mùa xuân (tháng 8 – 10 và tháng 2 – 4) hoặc chiều muộn trong ngày để ngắm cảnh chim bay về tổ đông nhất.',
    travelTips:
      'Nên sắp xếp đến khu vực bến thuyền Vườn Chim vào khoảng 16h30 để kịp chiêm ngưỡng khoảnh khắc hàng ngàn cánh chim chao liệng lúc mặt trời lặn.',
    mapsQuery: 'Vuon chim Thung Nham Ninh Binh',
    coordinatesLabel: '20.2185° N, 105.8938° E'
  }
];

export const DISHES: DishItem[] = [
  {
    id: 'thit-de-nui',
    name: 'Thịt dê núi Ninh Bình',
    origin: 'Đặc sản trứ danh vùng núi đá vôi Hoa Lư',
    shortDesc:
      'Thịt dê chăn thả tự nhiên trên các dãy núi đá vôi có thớ thịt săn chắc, thơm ngọt tự nhiên, chế biến thành hơn 20 món ngon nức tiếng.',
    image: '/src/assets/images/thit_de_nui_crop.jpg',
    artworkKey: 'thit_de',
    originAndFeatures:
      'Dê Ninh Bình được thả rông leo trèo trên các vách núi đá vôi Trường Yên, Gia Viễn, ăn các loại lá cây và thảo mộc tự nhiên như lá sảng, bách bộ, hoàn ngọc. Nhờ vậy thịt dê ít mỡ, da giòn, thịt chắc và không có mùi hôi đặc trưng.',
    flavorProfile:
      'Thịt mềm ngọt, thoảng hương thảo mộc núi rừng, quyện cùng vị chua thanh của chanh, hương thơm lá chanh thái chỉ, vừng rang bùi béo và gừng sả ấm nồng.',
    howToEnjoy:
      'Nổi bật nhất là món dê tái chanh ăn kèm lá sung, đinh lăng, chuối xanh, khế chua cuộn bánh tráng và chấm tương bần đậm đà; bên cạnh đó còn có dê hấp tía tô, dê nướng tảng và lẩu dê thuốc bắc.',
    famousArea: 'Vùng núi đá vôi Hoa Lư, Trường Yên và khu vực thành phố Ninh Bình',
    recommendedPlaces: [
      {
        name: 'Nhà hàng Đức Dê',
        address: 'Số 29 ngõ 458 Nguyễn Huệ, TP. Hoa Lư (Ninh Bình)',
        note: 'Quán lâu đời nổi tiếng với dê tái chanh, dê nướng và cơm cháy.'
      },
      {
        name: 'Nhà hàng Hoàng Giang',
        address: 'Hang Cá, Trường Yên, Hoa Lư, Ninh Bình',
        note: 'Không gian thoáng đãng gần khu di tích Cố đô Hoa Lư và Tràng An.'
      },
      {
        name: 'Nhà hàng Chính Thư',
        address: 'Thôn Khê Thượng, Ninh Xuân, Hoa Lư, Ninh Bình',
        note: 'Địa chỉ quen thuộc của du khách gần tuyến Tam Cốc – Hang Múa.'
      }
    ]
  },
  {
    id: 'com-chay-ninh-binh',
    name: 'Cơm cháy Ninh Bình',
    origin: 'Tinh hoa nghề nấu cơm gang truyền thống đất Cố đô',
    shortDesc:
      'Miếng cơm cháy vàng ươm, giòn rụm, thơm mùi gạo nếp cái hoa vàng, đạt độ hoàn hảo khi chấm cùng nước sốt thịt dê sánh đậm.',
    image: '/src/assets/images/com_chay_crop.jpg',
    artworkKey: 'com_chay',
    originAndFeatures:
      'Cơm cháy Ninh Bình có lịch sử hơn một thế kỷ, xuất phát từ sáng tạo kết hợp giữa gạo dẻo và gạo khô nấu bằng nồi gang đun củi. Cơm sau khi ép chặt, phơi nắng tự nhiên được chiên phồng giòn rụm.',
    flavorProfile:
      'Vị giòn tan xốp nhẹ của hạt gạo nếp thơm, hòa quyện vị mặn ngọt béo ngậy của chà bông (ruốc) và nước sốt thịt dê hầm rau củ sánh mịn.',
    howToEnjoy:
      'Bẻ từng miếng cơm cháy nóng giòn, rưới đều hoặc chấm trực tiếp vào bát nước sốt thịt dê kèm tim, cật xào thơm lừng hành tây và cà rốt.',
    famousArea: 'Thành phố Hoa Lư (Ninh Bình) và tuyến du lịch Tràng An – Tam Cốc',
    recommendedPlaces: [
      {
        name: 'Cơ sở Cơm cháy Đại Long',
        address: 'Quốc lộ 1A, TP. Hoa Lư, Ninh Bình',
        note: 'Thương hiệu sản xuất cơm cháy đóng gói nổi tiếng để mua làm quà.'
      },
      {
        name: 'Hệ thống Nhà hàng Thăng Long',
        address: 'Thôn Chi Phong, Trường Yên, Hoa Lư, Ninh Bình',
        note: 'Phục vụ cơm cháy nóng ăn kèm sốt dê tươi ngay sau khi tham quan Tràng An.'
      }
    ]
  },
  {
    id: 'nem-chua-yen-mac',
    name: 'Nem chua Yên Mạc',
    origin: 'Đặc sản tiến vua vùng Yên Mô',
    shortDesc:
      'Món nem truyền thống gói bằng lá ổi và lá chuối, mang vị chua thanh dịu nhẹ, thịt nạc tơi hồng và thơm nồng hương thính gạo.',
    image: '/src/assets/images/nem_yen_mac_crop.jpg',
    artworkKey: 'nem_yen_mac',
    originAndFeatures:
      'Tương truyền nem Yên Mạc ra đời từ thời nhà Nguyễn, do bà Phạm Thị Thư (con gái Thượng thư Phạm Thận Duật) truyền dạy kỹ thuật làm nem cung đình Huế kết hợp nguyên liệu địa phương vùng Yên Mạc, huyện Yên Mô.',
    flavorProfile:
      'Khác với nhiều loại nem khác, nem Yên Mạc làm từ thịt nạc mông thái mỏng giã dập trộn bì lợn thái chỉ và thính gạo rang, có vị chua dịu thanh tao, giòn sần sật và thơm mùi lá ổi.',
    howToEnjoy:
      'Thưởng thức bằng cách cuốn từng gắp nem với lá sung, lá mơ, lá đinh lăng hoặc rau thơm, chấm cùng nước mắm pha tỏi ớt chanh đường.',
    famousArea: 'Xã Yên Mạc, huyện Yên Mô, Ninh Bình',
    recommendedPlaces: [
      {
        name: 'Làng nghề Nem chua Yên Mạc (Cơ sở Anh Quân / Bà Tuyết)',
        address: 'Chợ Bút, xã Yên Mạc, Yên Mô, Ninh Bình',
        note: 'Nơi làm nem theo công thức gia truyền chuẩn vị gốc.'
      },
      {
        name: 'Chợ Rồng Ninh Bình',
        address: 'Đường Vân Giang, TP. Hoa Lư, Ninh Bình',
        note: 'Có các sạp đặc sản bán nem Yên Mạc tươi mới mỗi ngày.'
      }
    ]
  },
  {
    id: 'goi-ca-nhech-kim-son',
    name: 'Gỏi cá nhệch Kim Sơn',
    origin: 'Ẩm thực ven biển trứ danh vùng Kim Sơn',
    shortDesc:
      'Món ăn cầu kỳ nổi tiếng miền duyên hải Ninh Bình với thịt cá nhệch ngọt chắc trộn thính vàng thơm, ăn cùng chẻo đặc trưng và hàng chục loại lá.',
    image: '/src/assets/images/goi_ca_nhech_dish_1796196660632.jpg',
    artworkKey: 'goi_ca_nhech',
    originAndFeatures:
      'Cá nhệch sống ở vùng nước lợ cửa biển Kim Sơn có thân thon dài, thịt trắng dày và ít xương dăm. Người đầu bếp phải làm sạch nhớt cá bằng tro bếp hoặc lá tre, lọc xương khéo léo rồi thái lát mỏng ướp thính gạo nếp rang.',
    flavorProfile:
      'Vị ngọt tươi mát của thịt cá hoàn toàn không tanh, dậy mùi thơm bùi của thính gạo, vị chát nhẹ từ lá sung, lá ổi và vị béo cay nồng của bát nước chấm "chẻo" nấu từ xương cá và mẻ.',
    howToEnjoy:
      'Cuộn lá sung hoặc lá báng thành hình phễu, cho một gắp cá trộn thính, thêm rau thơm, hành khô, gừng sả và rưới nước chấm chẻo đỏ au lên trên.',
    famousArea: 'Thị trấn Phát Diệm và vùng ven biển huyện Kim Sơn, Ninh Bình',
    recommendedPlaces: [
      {
        name: 'Nhà hàng Vũ Bảo',
        address: 'Khu vực Phát Diệm, Kim Sơn & đường Nguyễn Huệ, TP. Hoa Lư',
        note: 'Địa chỉ nổi tiếng hàng đầu về đặc sản gỏi cá nhệch Kim Sơn chuẩn vị.'
      },
      {
        name: 'Khu ẩm thực Thị trấn Phát Diệm',
        address: 'Gần Nhà thờ đá Phát Diệm, Kim Sơn, Ninh Bình',
        note: 'Thuận tiện kết hợp thưởng thức khi tham quan Nhà thờ đá Phát Diệm.'
      }
    ]
  },
  {
    id: 'dua-dong-giao',
    name: 'Dứa Đồng Giao',
    origin: 'Nông sản ngọt lành vùng đồi Tam Điệp',
    shortDesc:
      'Giống dứa Queen (dứa hoa) nổi tiếng từ Nông trường Đồng Giao với quả nhỏ nhắn, mắt đều, ruột vàng óng và vị ngọt thơm đậm đà.',
    image: '/src/assets/images/dua_dong_giao_fruit_1796196661384.jpg',
    artworkKey: 'dua_dong_giao',
    originAndFeatures:
      'Được trồng trên vùng đất đồi bán sơn địa Tam Điệp từ những năm 1955 tại Nông trường Đồng Giao. Nhờ thổ nhưỡng và khí hậu đặc thù, dứa Đồng Giao có độ ngọt tự nhiên cao, ít xơ và hương thơm nồng nàn vượt trội.',
    flavorProfile:
      'Vị ngọt đậm thanh khiết xen lẫn chút chua dịu cân bằng, mọng nước và giòn thịt, tỏa hương thơm dễ chịu ngay khi vừa gọt vỏ.',
    howToEnjoy:
      'Ăn tươi trực tiếp chấm muối ớt, ép lấy nước giải khát mát lạnh ngày hè hoặc dùng làm nguyên liệu chế biến mứt, salad và các món kho xào truyền thống.',
    famousArea: 'Thành phố Tam Điệp và thung lũng dứa Đồng Giao, Ninh Bình',
    recommendedPlaces: [
      {
        name: 'Cửa hàng nông sản Đồng Giao (DOVECO)',
        address: 'Quốc lộ 1A, phường Trung Sơn, TP. Tam Điệp, Ninh Bình',
        note: 'Bán dứa tươi theo mùa và các sản phẩm nước ép, dứa đóng hộp chính gốc.'
      },
      {
        name: 'Các sạp trái cây vùng đồi Tam Điệp',
        address: 'Dọc tuyến đường vào Thung lũng dứa Đồng Giao, Tam Điệp',
        note: 'Dứa thu hoạch tại vườn tươi ngon nhất vào tháng 4 – tháng 7.'
      }
    ]
  },
  {
    id: 'mien-luon-ninh-binh',
    name: 'Miến lươn Ninh Bình',
    origin: 'Món quà sáng đậm đà hương vị đồng chiêm',
    shortDesc:
      'Bát miến dong dai mềm hòa quyện trong nước dùng ninh xương lươn ngọt thanh, phủ lên trên những miếng lươn đồng chiên giòn rụm và rau răm thơm ngát.',
    image: '/src/assets/images/mien_luon_crop.jpg',
    artworkKey: 'mien_luon',
    originAndFeatures:
      'Vùng đất Ninh Bình có nhiều đồng chiêm trũng nên nguồn lươn đồng tự nhiên rất dồi dào, thịt thơm và chắc. Nước dùng miến lươn được ninh kỳ công từ xương ống và xương lươn giã lọc trong nhiều giờ tạo màu nâu sóng sánh tự nhiên.',
    flavorProfile:
      'Nước dùng ngọt thanh sâu vị, không ngấy; thịt lươn rán giòn tan mà bên trong vẫn giữ được độ ngọt, kết hợp cùng hành phi, hoa chuối thái rối và rau răm tạo hương vị khó quên.',
    howToEnjoy:
      'Thưởng thức nóng vào bữa sáng hoặc bữa tối, vắt thêm chút chanh tươi, ớt chưng cay nồng và ăn kèm đĩa hoa chuối thái nhỏ.',
    famousArea: 'Khu vực trung tâm thành phố Hoa Lư (Ninh Bình)',
    recommendedPlaces: [
      {
        name: 'Quán Miến lươn Bà Phấn',
        address: 'Số 995 Trần Hưng Đạo, TP. Hoa Lư, Ninh Bình',
        note: 'Quán miến lươn gia truyền hơn 60 năm tuổi rất được người dân địa phương yêu thích.'
      },
      {
        name: 'Miến lươn Dũng Thanh',
        address: 'Số 999 Trần Hưng Đạo, TP. Hoa Lư, Ninh Bình',
        note: 'Nổi tiếng với cả miến lươn nước, miến trộn và cháo lươn.'
      }
    ]
  }
];

export const CULTURE_CHAPTERS: CultureChapter[] = [
  {
    id: 'co-do-dai-co-viet',
    index: '01',
    title: 'Lịch sử Cố đô Hoa Lư & Triều đại Đinh – Tiền Lê',
    kicker: 'Thế kỷ X · Kinh đô đầu tiên của nước Đại Cồ Việt',
    lead: 'Sau hơn một ngàn năm Bắc thuộc và loạn 12 sứ quân, vùng núi đá vôi Hoa Lư đã được Đinh Bộ Lĩnh lựa chọn làm nơi đặt nền móng cho nhà nước phong kiến tập quyền độc lập đầu tiên trong lịch sử dân tộc Việt Nam.',
    body: [
      'Năm 968, sau khi thu phục 12 sứ quân, Đinh Bộ Lĩnh lên ngôi Hoàng đế (Đinh Tiên Hoàng), đặt quốc hiệu là Đại Cồ Việt – khẳng định vị thế ngang hàng với phương Bắc. Những dãy núi đá vôi trùng điệp nối liền nhau bởi các đoạn tường thành nhân tạo dài hàng cây số biến Hoa Lư thành "quân thành thiên nhiên" kiên cố.',
      'Đến năm 980, trước họa xâm lăng của nhà Tống, Thái hậu Dương Vân Nga đã trao long bào cho Thập đạo tướng quân Lê Hoàn (Vua Lê Đại Hành). Từ kinh đô Hoa Lư, quân dân Đại Cồ Việt đã làm nên chiến thắng Bạch Đằng và Chi Lăng vang dội năm 981, bảo vệ vững chắc nền độc lập non trẻ trước khi kinh đô được dời về Thăng Long vào năm 1010.'
    ],
    quote: 'Địa thế Hoa Lư núi sông bao bọc, vững như bàn thạch, là cái nôi khai mở kỷ nguyên độc lập tự chủ lâu dài của nước Việt.',
    quoteSource: 'Tổng hợp tư liệu lịch sử Cố đô Hoa Lư',
    facts: [
      { label: 'Thời gian đóng đô', value: '968 – 1010 (42 năm)' },
      { label: 'Các triều đại', value: 'Nhà Đinh, Tiền Lê & đầu nhà Lý' },
      { label: 'Quốc hiệu', value: 'Đại Cồ Việt' }
    ],
    image: '/src/assets/images/hoa_lu_heritage_1796195877555.jpg',
    caption: 'Hình 1 — Không gian cổ kính trước Nghi môn Đền Vua Đinh Tiên Hoàng tựa lưng vào dãy núi đá vôi Trường Yên.'
  },
  {
    id: 'le-hoi-hoa-lu',
    index: '02',
    title: 'Lễ hội truyền thống Hoa Lư',
    kicker: 'Di sản văn hóa phi vật thể quốc gia',
    lead: 'Mỗi độ tháng Ba âm lịch, vùng đất Trường Yên lại rộn ràng tiếng trống hội, tái hiện khí thế hào hùng của buổi bình minh dựng nước thời Đinh Tiên Hoàng và Lê Đại Hành.',
    body: [
      'Lễ hội Hoa Lư (trước đây gọi là Lễ hội Trường Yên) được tổ chức thường niên từ ngày mùng 8 đến mùng 10 tháng 3 âm lịch tại Khu di tích lịch sử văn hóa Cố đô Hoa Lư. Đây là dịp để nhân dân cả nước tưởng nhớ công lao của hai vị Hoàng đế khai quốc cùng các bậc tiền nhân.',
      'Phần lễ mang đậm bản sắc cổ truyền với nghi thức Rước nước từ sông Hoàng Long về đền, lễ Mộc dục, lễ dâng hương và đọc chúc văn. Phần hội sinh động với trò diễn dân gian "Cờ lau tập trận" tái hiện tuổi thơ của Đinh Bộ Lĩnh tại thung lũng Thung Lau, cùng thi chèo thuyền, kéo chữ "Thái Bình" và hát Chèo truyền thống.'
    ],
    quote: 'Cờ lau tập trận năm xưa nay hóa thành nhịp trống hội ngân vang giữa thung lũng đá vôi Trường Yên.',
    quoteSource: 'Nét đẹp văn hóa dân gian Ninh Bình',
    facts: [
      { label: 'Thời gian tổ chức', value: 'Mùng 8 – 10 tháng 3 âm lịch' },
      { label: 'Nghi lễ tiêu biểu', value: 'Rước nước sông Hoàng Long' },
      { label: 'Trò diễn đặc sắc', value: 'Cờ lau tập trận, kéo chữ Thái Bình' }
    ],
    image: '/src/assets/images/hero_trang_an_1796195877198.jpg',
    caption: 'Hình 2 — Dòng sông lịch sử và núi non Tràng An – Trường Yên gắn liền với các nghi thức rước nước truyền thống.'
  },
  {
    id: 'kien-truc-di-tich',
    index: '03',
    title: 'Công trình kiến trúc và Di tích lịch sử',
    kicker: 'Giao thoa tinh hoa chạm khắc đá – gỗ Bắc Bộ',
    lead: 'Từ những ngôi đền cổ thời Hậu Lê trên nền cung điện thế kỷ X đến quần thể chùa chiền, nhà thờ đá độc đáo, Ninh Bình là bảo tàng sống động về nghệ thuật kiến trúc Việt Nam.',
    body: [
      'Đền Vua Đinh và Đền Vua Lê tại Hoa Lư nổi bật với kiểu kiến trúc "nội công ngoại quốc", sử dụng gỗ lim bền chắc và đá xanh Ninh Bình chạm khắc rồng phượng bay bổng. Cột kinh Phật ở chùa Nhất Trụ khắc bài chú Thủ Lăng Nghiêm bằng chữ Hán từ năm 995 vẫn sừng sững qua hơn một thiên niên kỷ.',
      'Bên cạnh đó, vùng đất Ninh Bình còn ghi dấu với Nhà thờ đá Phát Diệm (huyện Kim Sơn) – công trình giao hòa tuyệt mỹ giữa kiến trúc đình chùa truyền thống Việt Nam với kiến trúc Gothic phương Tây, xây dựng hoàn toàn bằng đá và gỗ lim suốt 24 năm cuối thế kỷ XIX.'
    ],
    quote: 'Mỗi phiến đá xanh, mái đao cong nơi Cố đô đều lưu giữ bàn tay tài hoa và tâm hồn tinh tế của nghệ nhân Việt.',
    quoteSource: 'Khảo cứu kiến trúc di sản Ninh Bình',
    facts: [
      { label: 'Di tích tiêu biểu', value: 'Đền Vua Đinh, Đền Vua Lê, Chùa Nhất Trụ' },
      { label: 'Công trình giao thoa', value: 'Nhà thờ đá Phát Diệm (Kim Sơn)' },
      { label: 'Chất liệu chủ đạo', value: 'Đá xanh nguyên khối & gỗ lim' }
    ],
    image: '/src/assets/images/bai_dinh_pagoda_1796196658743.jpg',
    caption: 'Hình 3 — Quần thể chùa Bái Đính đồ sộ với mái ngói truyền thống và bảo tháp uy nghi giữa núi rừng Ninh Bình.'
  },
  {
    id: 'lang-nghe-van-hoa',
    index: '04',
    title: 'Nghề thủ công truyền thống & Nét văn hóa địa phương',
    kicker: 'Hồn quê Bắc Bộ bên những dòng sông xanh',
    lead: 'Sự cần cù và khéo léo của người dân Ninh Bình được kết tinh qua hàng trăm năm trong các làng nghề đá mỹ nghệ, thêu ren, đan cói và nghệ thuật diễn xướng dân gian.',
    body: [
      'Nổi bật nhất là Làng nghề đá mỹ nghệ Ninh Vân (Hoa Lư) với lịch sử hơn 400 năm, nơi những khối đá vôi thô ráp hóa thành tượng nghệ thuật, lan can, cuốn thư đá có mặt trên khắp cả nước. Làng thêu ren Văn Lâm (Ninh Hải) nổi danh với những đường kim mũi chỉ mềm mại như vẽ tranh trên vải.',
      'Ở vùng ven biển Kim Sơn, nghề trồng cói và đan chiếu cói, đồ thủ công mỹ nghệ từ cói – bèo tây mang lại sinh kế bền vững và xuất khẩu đi nhiều quốc gia. Trong đời sống tinh thần, Ninh Bình còn là một trong những cái nôi của nghệ thuật hát Chèo và hát Xẩm cổ truyền.'
    ],
    quote: 'Từ tiếng đục đá vang vọng Ninh Vân đến mái chèo khua nước trên sông Ngô Đồng, văn hóa Ninh Bình luôn mộc mạc mà sâu lắng.',
    quoteSource: 'Chân dung làng nghề đất Cố đô',
    facts: [
      { label: 'Làng đá mỹ nghệ', value: 'Ninh Vân (Hoa Lư)' },
      { label: 'Làng thêu ren', value: 'Văn Lâm (Tam Cốc – Ninh Hải)' },
      { label: 'Nghề cói truyền thống', value: 'Vùng đồng cói Kim Sơn' }
    ],
    image: '/src/assets/images/van_long_wetland_culture_1796195879275.jpg',
    caption: 'Hình 4 — Nhịp sống thanh bình gắn liền với sông nước, đồng chiêm và ý thức giữ gìn di sản của người dân Ninh Bình.'
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question:
      'Quần thể danh thắng nào của Ninh Bình được UNESCO công nhận là Di sản Văn hóa và Thiên nhiên Thế giới?',
    options: [
      { key: 'A', text: 'Tràng An.' },
      { key: 'B', text: 'Hồ Gươm.' },
      { key: 'C', text: 'Vịnh Hạ Long.' },
      { key: 'D', text: 'Phong Nha.' }
    ],
    correctKey: 'A',
    explanation:
      'Quần thể danh thắng Tràng An được UNESCO công nhận năm 2014 và là Di sản hỗn hợp (Văn hóa và Thiên nhiên) đầu tiên của Việt Nam và Đông Nam Á.'
  },
  {
    id: 2,
    question: 'Đặc sản nào nổi tiếng nhất khi nhắc đến ẩm thực Ninh Bình?',
    options: [
      { key: 'A', text: 'Bún bò Huế.' },
      { key: 'B', text: 'Thịt dê núi.' },
      { key: 'C', text: 'Bánh đa cua.' },
      { key: 'D', text: 'Cao lầu.' }
    ],
    correctKey: 'B',
    explanation:
      'Thịt dê núi Ninh Bình nổi tiếng khắp cả nước nhờ dê được chăn thả trên núi đá vôi, thịt săn chắc và thơm ngọt tự nhiên.'
  },
  {
    id: 3,
    question: 'Cố đô Hoa Lư gắn liền với những triều đại nào?',
    options: [
      { key: 'A', text: 'Lý – Trần.' },
      { key: 'B', text: 'Nguyễn – Tây Sơn.' },
      { key: 'C', text: 'Đinh – Tiền Lê.' },
      { key: 'D', text: 'Hậu Lê – Nguyễn.' }
    ],
    correctKey: 'C',
    explanation:
      'Cố đô Hoa Lư là kinh đô của nước Đại Cồ Việt gắn liền với triều Đinh (968–980), triều Tiền Lê (980–1009) và những năm đầu triều Lý.'
  },
  {
    id: 4,
    question: 'Hang Múa nổi tiếng với trải nghiệm nào?',
    options: [
      { key: 'A', text: 'Leo núi ngắm toàn cảnh Tam Cốc.' },
      { key: 'B', text: 'Lặn biển.' },
      { key: 'C', text: 'Trượt tuyết.' },
      { key: 'D', text: 'Khám phá sa mạc.' }
    ],
    correctKey: 'A',
    explanation:
      'Du khách chinh phục 486 bậc đá lên đỉnh Ngọa Long (Hang Múa) để ngắm nhìn toàn cảnh sông Ngô Đồng và cánh đồng lúa Tam Cốc.'
  },
  {
    id: 5,
    question: 'Đặc sản cơm cháy Ninh Bình thường được ăn kèm với gì?',
    options: [
      { key: 'A', text: 'Sốt cà chua.' },
      { key: 'B', text: 'Nước sốt thịt dê.' },
      { key: 'C', text: 'Kem tươi.' },
      { key: 'D', text: 'Nước cốt chanh.' }
    ],
    correctKey: 'B',
    explanation:
      'Cơm cháy Ninh Bình giòn rụm khi kết hợp cùng nước sốt thịt dê đậm đà tạo nên cặp đôi ẩm thực trứ danh của đất Cố đô.'
  }
];

export const ITINERARY_STEPS: ItineraryStep[] = [
  {
    id: 'sang',
    period: 'Buổi sáng',
    timeRange: '07:30 – 11:30',
    title: 'Tham quan Tràng An & khám phá núi đá vôi',
    description:
      'Khởi hành sớm đến Bến thuyền Tràng An, ngồi thuyền nan xuôi dòng nước ngọc bích qua các hang động xuyên thủy và di tích Đền Trình, Hành cung Vũ Lâm.',
    targetType: 'destination',
    targetId: 'trang-an',
    targetLabel: 'Xem chi tiết Tràng An',
    image: '/src/assets/images/hero_trang_an_1796195877198.jpg'
  },
  {
    id: 'trua',
    period: 'Buổi trưa',
    timeRange: '11:30 – 13:30',
    title: 'Thưởng thức thịt dê núi và cơm cháy',
    description:
      'Dừng chân nghỉ trưa tại khu vực Trường Yên hoặc trung tâm thành phố, thưởng thức đặc sản dê tái chanh, dê hấp lá tía tô cùng cơm cháy chấm sốt dê nóng giòn.',
    targetType: 'dish',
    targetId: 'thit-de-nui',
    targetLabel: 'Tìm hiểu Thịt dê núi',
    image: '/src/assets/images/ninh_binh_goat_rice_1796195878779.jpg'
  },
  {
    id: 'chieu',
    period: 'Buổi chiều',
    timeRange: '13:30 – 17:30',
    title: 'Tham quan Cố đô Hoa Lư và Hang Múa',
    description:
      'Đầu giờ chiều ghé thăm Đền Vua Đinh – Vua Lê tìm hiểu lịch sử nước Đại Cồ Việt. Đến 16h00 chinh phục đỉnh Ngọa Long (Hang Múa) đón hoàng hôn rực rỡ trên Tam Cốc.',
    targetType: 'destination',
    targetId: 'hang-mua',
    targetLabel: 'Xem chi tiết Hang Múa',
    image: '/src/assets/images/hang_mua_tam_coc_1796195876854.jpg'
  },
  {
    id: 'toi',
    period: 'Buổi tối',
    timeRange: '18:00 – 21:00',
    title: 'Thưởng thức ẩm thực địa phương và nghỉ ngơi',
    description:
      'Buổi tối dạo phố, thưởng thức bát miến lươn nóng hổi cùng nem chua Yên Mạc, mua dứa Đồng Giao hoặc cơm cháy làm quà và thư giãn nghỉ ngơi.',
    targetType: 'dish',
    targetId: 'mien-luon-ninh-binh',
    targetLabel: 'Tìm hiểu Miến lươn',
    image: '/src/assets/images/ninh_binh_mien_luon_nem_1796195878832.jpg'
  }
];
