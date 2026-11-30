// Toàn bộ chữ hiển thị trên trang (tiếng Việt).
// Câu chữ khớp với docs/landing-brief.md — sửa ở đây, trang đổi theo.

const vi = {
  meta: {
    title: 'Bảo mẫu Giáo dục sớm tại nhà cho bé 0–6 tuổi | Trông Trẻ Pro',
  },

  header: {
    hotlineLabel: 'Hotline',
    cta: 'Tư vấn miễn phí',
    logoAlt: 'Trông Trẻ Pro',
  },

  hero: {
    eyebrow: 'Cho ba mẹ có con 0–6 tuổi · Hà Nội & TP.HCM',
    title: 'Ba mẹ yên tâm đi làm. Ở nhà, con có cô vừa chăm, vừa dạy.',
    lead: 'Bảo mẫu được đào tạo giáo dục sớm, hồ sơ minh bạch, có Ban điều hành theo dõi từng ca. Mỗi ngày con được ăn, ngủ đúng nếp và chơi đúng thứ con cần ở tuổi đó — không phải “trông cho khỏi khóc”.',
    cta: 'Nhận tư vấn chọn cô miễn phí',
    ctaNote: 'Gặp cô trước, ưng rồi mới bắt đầu. Khảo sát miễn phí với ca trên 5 buổi.',
    callPrefix: 'Gọi',
    facts: [
      'Từ sơ sinh tới 6 tuổi',
      'Ca 4 giờ, cả ngày, buổi tối hoặc 24/24',
      'Hồ sơ nhân thân minh bạch',
      'Thành viên Hiệp hội Bảo mẫu Quốc tế INA',
    ],
    imageAlt: 'Cô bảo mẫu Trông Trẻ Pro chơi cùng bé tại nhà',
    noteTag: 'Ghi chú cuối ca · minh hoạ',
    noteLines: ['Ăn hết bát cháo', 'Ngủ trưa 1 giờ 40 phút', 'Hôm nay con xếp được 3 vòng màu'],
  },

  pains: {
    eyebrow: 'Nghe quen không?',
    title: 'Có câu nào giống nhà mình không?',
    items: [
      'Hết 6 tháng nghỉ sinh rồi, tuần sau đi làm mà vẫn chưa biết gửi con cho ai.',
      'Tìm người qua hội nhóm, gặp đúng một lần rồi giao con cả ngày. Đi làm mà cứ mở camera ra xem.',
      'Ông bà thương cháu nhưng đã mệt. Mà góp ý cách chăm thì lại thành chuyện.',
      'Cô trông được, nhưng cả ngày con chỉ xem điện thoại cho ngoan.',
      'Vừa quen cô thì cô nghỉ ngang, cả nhà lại xoay như chong chóng.',
      'Con hơn 2 tuổi mà nói chưa nhiều. Không biết do con, hay do mình không có thời gian chơi với con.',
    ],
    closingA: 'Ba mẹ không thiếu người trông con. Ba mẹ thiếu',
    closingStrong: 'một người mình dám giao con',
    closingB: '— và biết rõ cả ngày con đã làm gì.',
  },

  day: {
    eyebrow: 'Khi đã có cô',
    title: 'Một ngày thứ Ba, ba tuần sau khi có cô',
    items: [
      { time: '07:30', text: 'Cô đến. Ba mẹ dặn hai câu rồi đi làm. Nếp ăn ngủ của con đã thống nhất từ buổi khảo sát, không cần tờ giấy dặn dò dài một trang.' },
      { time: '10:00', text: 'Con xếp cốc theo màu, nghe cô kể chuyện bằng tranh. Đó là bài trong kế hoạch tuần của con, không phải “chơi cho hết giờ”.' },
      { time: '12:30', text: 'Con ngủ trưa đúng giờ. Ba mẹ ăn trưa mà không cần mở camera.' },
      { time: '17:30', text: 'Ba mẹ về. Cô kể hôm nay con làm được gì mới rồi bàn giao. Con đang lật sách, không cầm điện thoại.' },
    ],
    closing: 'Câu đầu tiên ba mẹ hỏi không còn là “hôm nay con có khóc không?”, mà là “hôm nay con học được gì?”.',
    note: 'Minh hoạ theo ca cả ngày 7:30–17:30.',
    imageAlt: 'Cô bảo mẫu chơi vỗ tay cùng bé gái',
  },

  layers: {
    eyebrow: 'Vì sao khó đến vậy?',
    title: 'Tìm người trông con khó, vì cần đủ 5 điều cùng lúc',
    items: [
      { title: 'Người tử tế, rõ lai lịch', text: 'Hồ sơ nhân thân được kiểm tra, không chỉ “người quen giới thiệu”.' },
      { title: 'Chăm đúng cách', text: 'Ăn, ngủ, vệ sinh theo khoa học và theo đúng nếp nhà mình.' },
      { title: 'Biết chơi để dạy', text: '0–6 tuổi là giai đoạn con lớn nhanh nhất. Cô biết con cần gì ở từng tháng tuổi.' },
      { title: 'Có người kiểm tra cô', text: 'Có ai đó ngoài ba mẹ theo dõi, đánh giá và hướng dẫn cô.' },
      { title: 'Có chỗ dựa khi có chuyện', text: 'Cô ốm, hai bên chưa hợp, con có thay đổi: ba mẹ có Ban điều hành để báo, không phải tự xoay một mình.' },
    ],
    usualLabel: 'Tự tìm người',
    oursLabel: 'Trông Trẻ Pro',
    // Mức tự tìm người thường đạt được cho từng lớp: 'yes' | 'partial' | 'no'
    usual: ['partial', 'partial', 'no', 'no', 'no'],
    statusText: { yes: 'Có', partial: 'Tuỳ người', no: 'Thường không' },
    closing: 'Tìm qua người quen hay hội nhóm thường mới chắc được lớp đầu tiên — mà nhiều khi cũng chưa chắc. Trông Trẻ Pro làm đủ cả năm lớp.',
    cta: 'Tìm cô hợp với nhà mình',
  },

  proof: {
    eyebrow: 'Có thật không?',
    title: 'Đừng chỉ nghe chúng tôi nói. Tự xem.',
    stats: {
      families: 'gia đình đã dùng dịch vụ',
      satisfied: 'phụ huynh hài lòng và quay lại',
      trained: 'giáo viên, bảo mẫu đã ký hợp đồng và được đào tạo giáo dục sớm',
      ina: 'Thành viên Hiệp hội Bảo mẫu Quốc tế (International Nanny Association)',
    },
    statsNote: 'Số liệu do Trông Trẻ Pro công bố.',
    videosTitle: 'VTV đưa tin về Trông Trẻ Pro',
    videoLabel: 'Phát video',
    videoTitle: 'Dự án Trông Trẻ Pro trong bản tin “Chuyển động 24h” (VTV)',
    appTitle: 'App phụ huynh Trông Trẻ Pro',
    appText: 'Tải về xem trước cách ba mẹ trao đổi với cô và Ban điều hành.',
    appStore: 'App Store',
    googlePlay: 'Google Play',
  },

  get: {
    eyebrow: 'Mình được gì?',
    title: 'Nhà mình nhận được gì',
    groups: [
      {
        title: 'Một cô bảo mẫu hợp với con',
        items: [
          'Chọn theo tuổi của con, ca cần và khu vực',
          'Nhận thẻ thông tin của cô trước buổi gặp',
          'Hồ sơ nhân thân theo quy định của Luật Lao động',
          'Cô được đào tạo về chăm sóc trẻ và giáo dục sớm, đào tạo lại định kỳ',
        ],
      },
      {
        title: 'Chăm sóc mỗi ngày',
        items: [
          'Thời gian biểu và kế hoạch công việc thống nhất với gia đình',
          'Ăn, ngủ, vệ sinh theo khoa học',
          'Giữ nếp sinh hoạt của nhà mình',
          'Chuẩn mực giao tiếp và đạo đức nghề',
        ],
      },
      {
        title: 'Giáo dục sớm ngay tại nhà',
        items: [
          '5 lĩnh vực: vận động, ngôn ngữ, nhận thức, tình cảm – xã hội, thẩm mỹ',
          'Học qua chơi, theo đúng độ tuổi',
          'Kế hoạch riêng cho con, không dùng chung một giáo án',
          'Gợi ý cách sắp góc chơi, đồ chơi ngay trong nhà',
        ],
      },
      {
        title: 'Ban điều hành đứng sau',
        items: [
          'Kênh trao đổi 3 bên: gia đình – cô – Ban điều hành',
          'Báo cáo định kỳ kèm đánh giá chất lượng',
          'Kiểm tra trực tiếp tại nhà định kỳ',
          'Cô được đào tạo nâng cao riêng cho ca nhà mình',
        ],
      },
    ],
  },

  process: {
    eyebrow: 'Bắt đầu thế nào?',
    title: 'Từ cuộc gọi đầu tiên đến ngày cô bắt đầu',
    steps: [
      { title: 'Kể về con', text: 'Ba mẹ để lại số điện thoại, gọi hotline hoặc đặt trên app. Tư vấn viên hỏi về tuổi, nếp sinh hoạt của con và ca nhà mình cần.' },
      { title: 'Nhận thẻ thông tin của cô, hẹn khảo sát', text: 'Ba mẹ biết trước cô là ai. Ca trên 5 buổi được khảo sát miễn phí.' },
      { title: 'Cô bắt đầu theo kế hoạch đã thống nhất', text: 'Thời gian biểu, kế hoạch chăm sóc và chơi – học của con.' },
      { title: 'Theo dõi và điều chỉnh', text: 'Báo cáo, kiểm tra định kỳ, điều chỉnh kế hoạch theo sự tiến bộ của con.' },
    ],
    cta: 'Bắt đầu bước 1',
  },

  compare: {
    eyebrow: 'Sao không chọn cách khác?',
    title: 'Mỗi cách đều có chỗ hợp. Đây là khác biệt.',
    columns: ['Ông bà trông', 'Người quen, hội nhóm giới thiệu', 'Gửi nhà trẻ sớm', 'Bảo mẫu Trông Trẻ Pro'],
    rows: [
      { label: 'Con ở đâu', cells: ['Ở nhà', 'Ở nhà', 'Ở lớp, nhiều bạn', 'Ở nhà'] },
      { label: 'Lai lịch người trông', cells: ['Người nhà', 'Ba mẹ tự hỏi han', 'Nhà trường lo', 'Hồ sơ được kiểm tra'] },
      { label: 'Chơi – học theo tuổi', cells: ['Tuỳ sức ông bà', 'Ít khi', 'Có, theo giáo án chung', 'Có, theo kế hoạch riêng của con'] },
      { label: 'Ai kiểm tra cách chăm', cells: ['Khó góp ý', 'Ba mẹ tự xem', 'Nhà trường', 'Ban điều hành, báo cáo định kỳ'] },
      { label: 'Khi người trông bận, nghỉ', cells: ['Cả nhà xoay', 'Tìm lại từ đầu', 'Theo lịch trường', 'Báo Ban điều hành'] },
      { label: 'Chi phí', cells: ['Thấp nhất', 'Thường thấp hơn', 'Theo học phí', 'Theo ca, cao hơn tự tìm'] },
    ],
    note: 'Ông bà là lựa chọn ấm áp nhất nếu sức khoẻ cho phép. Nhà trẻ hợp khi con đã sẵn sàng đi lớp. Bảo mẫu Trông Trẻ Pro hợp khi ba mẹ muốn con ở nhà mà vẫn có người làm chuyên môn.',
    scrollHint: 'Vuốt ngang để xem đủ bảng →',
  },

  fit: {
    eyebrow: 'Có đúng cho nhà mình?',
    title: 'Trông Trẻ Pro hợp với nhà nào',
    yesTitle: 'Hợp nếu',
    yes: [
      'Ba mẹ đi làm lại và muốn con ở nhà thêm một thời gian.',
      'Nhà có em bé sơ sinh, cần người có chuyên môn những tháng đầu.',
      'Ba mẹ muốn con được chơi có chủ đích, không chỉ “trông cho khỏi khóc”.',
    ],
    noTitle: 'Chưa hợp nếu',
    no: [
      'Cần một người kiêm toàn bộ việc nhà cho cả gia đình. Cô tập trung vào con.',
      'Cần người ngay trong vài giờ tới. Ghép cô cần thời gian gặp và khảo sát.',
      'Nhà ở ngoài Hà Nội và TP.HCM. Vẫn gọi hỏi được, tuỳ khu vực.',
    ],
  },

  pricing: {
    eyebrow: 'Bao nhiêu tiền?',
    title: 'Chọn ca phù hợp với nhà mình',
    lead: 'Giá tính theo ca và khu vực. Tư vấn viên báo giá cụ thể sau khi hiểu nhu cầu của nhà mình.',
    popular: 'Được chọn nhiều nhất',
    priceOnRequest: 'Báo giá theo ca',
    packages: {
      'so-sinh': {
        name: 'Bảo mẫu sơ sinh',
        age: '0–3 tháng',
        tagline: 'Đồng hành từ những ngày đầu đời.',
        items: ['Chăm sóc sơ sinh theo khoa học', 'Giúp con vào nếp ăn, ngủ', 'Ca ngày hoặc 24/24'],
        cta: 'Chọn gói sơ sinh',
        imageAlt: 'Cô bảo mẫu chăm em bé sơ sinh',
      },
      'tre-nho': {
        name: 'Bảo mẫu trẻ nhỏ',
        age: '3 tháng – 6 tuổi',
        tagline: 'Chăm và dạy trong suốt những năm đầu.',
        items: ['Ca 4 giờ: 7:30–11:30 hoặc 13:30–17:30', 'Cả ngày: 7:30–17:30', 'Ca tối: 17:30–20:30', 'Kế hoạch giáo dục sớm riêng cho con'],
        cta: 'Chọn gói trẻ nhỏ',
        imageAlt: 'Cô bảo mẫu chơi cùng bé',
      },
      '24-24': {
        name: 'Bảo mẫu 24/24h',
        age: '3 tháng – 6 tuổi',
        tagline: 'Có người đồng hành cả ngày lẫn đêm.',
        items: ['Ở cùng gia đình', 'Chăm sóc và giáo dục sớm trọn ngày', 'Hợp nhà có lịch làm việc dày'],
        cta: 'Chọn gói 24/24h',
        imageAlt: 'Cô bảo mẫu đồng hành cùng bé',
      },
    },
    extraText: 'Chỉ cần giáo viên giáo dục sớm 1-1 theo buổi?',
    extraCta: 'Hỏi về giáo dục sớm 1-1',
  },

  promises: {
    eyebrow: 'Lỡ không hợp thì sao?',
    title: 'Để ba mẹ quyết định mà không phải đoán',
    items: [
      { title: 'Biết cô trước khi gặp', text: 'Thẻ thông tin của cô được gửi trước buổi khảo sát.' },
      { title: 'Khảo sát miễn phí', text: 'Với mọi ca trên 5 buổi.' },
      { title: 'Hồ sơ minh bạch', text: 'Hồ sơ nhân thân được cung cấp và kiểm tra theo quy định của Luật Lao động.' },
      { title: 'Theo dõi đến cùng', text: 'Báo cáo định kỳ, kiểm tra trực tiếp tại nhà, điều chỉnh kế hoạch khi cần.' },
    ],
    cta: 'Nhận tư vấn chọn cô miễn phí',
  },

  team: {
    eyebrow: 'Ai đứng sau?',
    title: 'Bắt đầu từ chính nỗi lo của cha mẹ',
    story: 'Trông Trẻ Pro ra đời từ một câu hỏi rất quen: giao con cho ai thì mình mới yên tâm? Chúng tôi muốn người chăm con là người bạn đồng hành của cả nhà, và muốn nghề bảo mẫu ở Việt Nam có một chuẩn mực mới.',
    mottoLabel: 'Phương châm của chúng tôi',
    motto: 'Tận tâm trong từng tương tác',
    people: {
      thuy: { name: 'TS. Vũ Thị Thúy', role: 'Sáng lập Trông Trẻ Pro và Học viện Vườn Ươm', bio: 'Tiến sĩ Đo lường & Đánh giá Giáo dục, Thạc sĩ Văn học và Quản lý Giáo dục.' },
      hien: { name: 'ThS. Hoàng Thị Hiền', role: 'Trưởng phòng Đào tạo', bio: 'Thạc sĩ Giáo dục đặc biệt, phụ trách xây dựng chương trình và giám sát chất lượng giáo dục sớm.' },
      dieuanh: { name: 'Trần Diệu Anh', role: 'Quản lý chương trình đào tạo', bio: 'Từng là bảo mẫu chuyên nghiệp tại Pháp, huấn luyện viên phương pháp EASY với hơn 5.000 giờ thực hành.' },
    },
    inaText: 'Trông Trẻ Pro là thành viên International Nanny Association (INA) — tổ chức nghề nghiệp quốc tế về chăm sóc và giáo dục trẻ tại nhà.',
    officesTitle: 'Gặp chúng tôi trực tiếp',
  },

  faq: {
    eyebrow: 'Còn băn khoăn?',
    title: 'Ba mẹ hay hỏi',
    quickPrefix: 'Hỏi nhanh qua Zalo',
    items: [
      { q: 'Tìm người qua hội nhóm rẻ hơn, sao phải qua Trông Trẻ Pro?', a: 'Tìm qua hội nhóm có thể rẻ hơn, và nhiều nhà vẫn gặp được người tốt. Khác biệt nằm ở phần sau buổi gặp đầu: hồ sơ được kiểm tra, cô được đào tạo giáo dục sớm, có Ban điều hành theo dõi và báo cáo định kỳ. Ba mẹ trả cho việc không phải tự kiểm tra, tự kèm cô và tự xoay khi có chuyện.' },
      { q: 'Bảo mẫu khác giúp việc thế nào? Cô có làm việc nhà không?', a: 'Cô tập trung chăm sóc và chơi – học cùng con: ăn, ngủ, vệ sinh, hoạt động theo tuổi. Những việc liên quan tới con sẽ được thống nhất trong buổi khảo sát.' },
      { q: 'Làm sao tôi biết cô đáng tin?', a: 'Hồ sơ nhân thân được cung cấp và kiểm tra theo quy định của Luật Lao động. Ba mẹ nhận thẻ thông tin của cô trước khi gặp, và gặp cô trong buổi khảo sát trước khi bắt đầu.' },
      { q: 'Giá bao nhiêu?', a: 'Giá tính theo ca (4 giờ, cả ngày, buổi tối, 24/24) và khu vực. Tư vấn viên báo giá cụ thể sau cuộc gọi đầu, trước khi ba mẹ quyết định.' },
      { q: 'Cô ốm hoặc nghỉ thì sao?', a: 'Ba mẹ báo qua kênh trao đổi 3 bên để Ban điều hành hỗ trợ sắp xếp, không phải tự xoay một mình.' },
      { q: 'Con mới vài tuần tuổi được không?', a: 'Được. Gói Bảo mẫu sơ sinh dành cho bé từ 0 đến 3 tháng tuổi.' },
      { q: 'Ca làm linh hoạt thế nào?', a: 'Ca 4 giờ buổi sáng (7:30–11:30) hoặc buổi chiều (13:30–17:30), cả ngày (7:30–17:30), ca tối (17:30–20:30), hoặc 24/24.' },
      { q: '“Giáo dục sớm” tại nhà là con học gì?', a: 'Con học qua chơi, theo 5 lĩnh vực: vận động, ngôn ngữ, nhận thức, tình cảm – xã hội, thẩm mỹ. Kế hoạch dựa trên buổi khảo sát và được đánh giá lại định kỳ.' },
      { q: 'Tôi theo dõi con thế nào khi đi làm?', a: 'Qua kênh trao đổi 3 bên, báo cáo định kỳ và app phụ huynh Trông Trẻ Pro.' },
      { q: 'Trông Trẻ Pro có ở khu vực của tôi không?', a: 'Hiện có văn phòng tại Hà Nội (Ba Đình, Tây Hồ) và TP.HCM (Gò Vấp). Ở khu vực khác, ba mẹ cứ để lại số, chúng tôi báo lại khả năng sắp xếp.' },
    ],
  },

  form: {
    eyebrow: 'Bắt đầu từ một cuộc gọi',
    title: 'Kể cho chúng tôi nghe về con',
    lead: 'Để lại số điện thoại, Trông Trẻ Pro gọi lại tư vấn và gửi thẻ thông tin của cô hợp với nhà mình. Miễn phí, chưa cần quyết định gì.',
    needLabel: 'Ba mẹ đang quan tâm',
    needRemove: 'Bỏ chọn',
    needs: {
      'tu-van': 'Tư vấn chung',
      'so-sinh': 'Bảo mẫu sơ sinh (0–3 tháng)',
      'tre-nho': 'Bảo mẫu trẻ nhỏ (3 tháng – 6 tuổi)',
      '24-24': 'Bảo mẫu 24/24h',
      'gds-1-1': 'Giáo viên giáo dục sớm 1-1',
    },
    fields: {
      name: 'Họ tên ba/mẹ',
      namePlaceholder: 'Ví dụ: Nguyễn Thu Hà',
      phone: 'Số điện thoại (có Zalo)',
      phonePlaceholder: '09xx xxx xxx',
      childAge: 'Con bao nhiêu tuổi',
      childAgePlaceholder: 'Chọn độ tuổi',
      city: 'Khu vực',
      note: 'Ghi chú',
      noteOptional: 'không bắt buộc',
      notePlaceholder: 'Ca cần, quận/huyện, điều ba mẹ lo nhất…',
    },
    childAges: {
      'mang-bau': 'Đang mang bầu',
      '0-3m': '0–3 tháng',
      '3-12m': '3–12 tháng',
      '1-3y': '1–3 tuổi',
      '3-6y': '3–6 tuổi',
    },
    cities: { hn: 'Hà Nội', hcm: 'TP.HCM', khac: 'Tỉnh, thành khác' },
    errors: {
      name: 'Anh/chị cho biết tên để tư vấn viên tiện xưng hô.',
      phone: 'Số điện thoại chưa đúng. Ví dụ: 0963 459 888.',
      childAge: 'Anh/chị chọn độ tuổi của con.',
      city: 'Anh/chị chọn khu vực.',
    },
    submit: 'Gửi — nhận tư vấn miễn phí',
    sending: 'Đang gửi…',
    privacy: 'Thông tin chỉ dùng để tư vấn, không chia sẻ cho bên thứ ba.',
    altPrefix: 'Ngại điền form? Gọi',
    altOr: 'hoặc',
    altZalo: 'nhắn Zalo',
    failTitle: 'Chưa gửi được.',
    failText: 'Anh/chị thử lại, hoặc gọi ngay {hotline} — thông tin vừa nhập vẫn còn nguyên.',
    thanksTitle: 'Đã nhận thông tin của anh/chị.',
    thanksText: 'Tư vấn viên Trông Trẻ Pro sẽ gọi lại trong giờ làm việc để hỏi thêm về con, rồi gửi thẻ thông tin của cô phù hợp.',
    thanksAgain: 'Gửi thêm một yêu cầu khác',
  },

  footer: {
    tagline: 'Bảo mẫu Giáo dục sớm tại nhà. Tận tâm trong từng tương tác.',
    contactTitle: 'Liên hệ',
    officesTitle: 'Văn phòng',
    followTitle: 'Theo dõi',
    hn: 'Hà Nội',
    hcm: 'TP.HCM',
    proTitle: 'Anh/chị là bảo mẫu, giáo viên mầm non?',
    training: 'Xem chương trình đào tạo',
    careers: 'Cơ hội nghề nghiệp',
    codeLabel: 'MST',
    rights: '© 2026 Trông Trẻ Pro',
  },

  mobileBar: {
    zalo: 'Zalo',
    cta: 'Nhận tư vấn miễn phí',
  },
};

export default vi;
