import { assets } from '../assetsConfig';

export const projectContent = {
  // SEO Metadata
  seo: {
    title: 'Phối Cảnh Nhà Anh Quang | Hồ Sơ Dự Án Trực Quan Hóa AI',
    description: 'Hồ sơ dự án kiến trúc ứng dụng AI chuyển đổi bản vẽ kỹ thuật 2D thành phối cảnh 3D mặt bằng, ngoại thất chân thực và thước phim phối cảnh điện ảnh.',
    ogTitle: 'Hồ Sơ Dự Án Nhà Anh Quang | Kiến Trúc Nhà Phố 6 Tầng Ứng Dụng AI',
    ogDescription: 'Quy trình thuyết trình thiết kế kiến trúc thông minh, kết hợp tính chính xác của bản vẽ CAD truyền thống và công nghệ dựng hình AI tối tân.',
    ogImageAlt: 'Phối cảnh ngoại thất nhà anh Quang về đêm',
  },

  // Navbar
  navbar: {
    logo: 'Quang House',
    logoBadge: 'TRỰC QUAN HÓA AI',
    links: [
      { name: 'Tổng quan', href: '#overview' },
      { name: 'Triết lý', href: '#philosophy' },
      { name: 'So sánh', href: '#compare' },
      { name: 'Mặt bằng 3D', href: '#floors' },
      { name: 'Bản vẽ CAD', href: '#plans' },
      { name: 'Ngoại thất', href: '#exterior' },
      { name: 'Thước phim', href: '#video' },
      { name: 'Quy trình', href: '#workflow' },
    ],
    watchVideoBtn: 'Xem video điện ảnh',
  },

  // Hero Section
  hero: {
    upperBadge: 'Nhà Phố Cao Cấp Việt Nam • Hồ Sơ Thuyết Trình AI',
    title: 'Trực quan hóa không gian nhà phố 6 tầng bằng AI',
    subtitle: 'Chuyển đổi từ hồ sơ kỹ thuật 2D sang phối cảnh 3D, ngoại thất và video cinematic với độ chính xác cao cho thuyết trình phương án kiến trúc.',
    ctaView: 'Khám phá hồ sơ dự án',
    ctaWatch: 'Xem thước phim điện ảnh',
    scrollBadge: 'Khám phá quy trình',
  },

  // Project Overview Section
  overview: {
    eyebrow: 'Tổng Quan Dự Án',
    title: 'Từ Bản Vẽ Kỹ Thuật 2D Đến Mô Phỏng Trực Quan Cao Cấp',
    sectionTitle: 'Định Nghĩa Lại Quy Trình Thuyết Trình Kiến Trúc',
    paragraph1: 'Dự án thể hiện cách ứng dụng AI vào quy trình thuyết trình kiến trúc một cách thực tiễn. Từ bản vẽ CAD 2D của công trình nhà phố 6 tầng tại Hà Nội, hệ thống tạo ra mô hình mặt bằng 3D, phối cảnh ngoại thất theo bối cảnh ánh sáng và video mô phỏng chuyển động camera.',
    paragraph2: 'Quy trình tập trung vào độ tin cậy kỹ thuật và khả năng truyền đạt. Khi kết hợp dữ liệu mặt bằng, vật liệu hoàn thiện và thông số ánh sáng, AI giúp rút ngắn thời gian diễn họa mà vẫn giữ được tính nhất quán của phương án thiết kế.',
    programTitle: 'Không Gian Chức Năng',
    spaces: [
      'Khu vực Gara',
      'Phòng khách sang trọng',
      'Không gian ẩm thực',
      'Khu vực bếp đảo',
      'Phòng ngủ Master Suite',
      'Giếng trời & Khoảng thông tầng',
      'Không gian thờ phụng',
      'Phòng tập thể thao Gym',
      'Vườn mái Rooftop',
      'Hiên thư giãn trà đạo',
    ],
    stats: [
      { label: 'Vị trí công trình', value: 'Liền kề đô thị, Việt Nam' },
      { label: 'Quy mô xây dựng', value: '6 tầng nổi hiện đại' },
      { label: 'Loại hình kiến trúc', value: 'Biệt thự phố cao cấp' },
      { label: 'Mặt tiền', value: 'Rộng 7.0m hoàn mỹ' },
      { label: 'Chiều sâu đất', value: 'Dài 17.9m tối ưu' },
      { label: 'Chiều sâu xây dựng', value: 'Khoảng 14.8m lùi thông thoáng' },
    ],
  },

  // Design Philosophy Section
  philosophy: {
    eyebrow: 'Triết Lý Thiết Kế',
    title: 'Nơi Sự Chính Xác Kỹ Thuật Gặp Gỡ Trí Tưởng Tượng Kiến Trúc',
    paragraph: 'Dự án này kiến tạo một phương thức tiếp cận lai độc đáo. Chúng tôi tôn trọng tuyệt đối kích thước kỹ thuật chuẩn xác của hồ sơ thiết kế cơ sở, đồng thời ứng dụng tốc độ trực quan hóa không gian tức thì của AI. Mục tiêu không phải là thay thế bản vẽ truyền thống mà là phương tiện giao tiếp ưu việt giúp khách hàng nắm bắt được luồng ánh sáng, màu sắc vật liệu, diện tích tỷ lệ chỉ trong vài phút thay vì chờ đợi hàng tuần.',
    cards: [
      {
        title: 'Neo Giữ Kỹ Thuật',
        description: 'Mỗi phối cảnh kiến trúc được sinh ra dựa trên nền tảng bản vẽ mặt bằng nguyên bản, tuân thủ nghiêm ngặt lưới cột chịu lực, vị trí lõi thang máy, thang bộ và trục kỹ thuật.',
      },
      {
        title: 'Nghệ Thuật Kể Chuyện',
        description: 'Thuật toán khuếch tán (diffusion) biến đổi những đường nét đen trắng thành không gian tràn đầy sức sống thông qua việc tính toán chuẩn hướng mặt trời mọc/lặn, cường độ đèn nội thất và mảng xanh nhiệt đới.',
      },
      {
        title: 'Giao Tiếp Hiệu Quả',
        description: 'Cắt giảm tối đa thời gian chờ đợi phản hồi giữa chủ đầu tư và đơn vị thiết kế. Khách hàng cảm nhận ngay lập tức chất liệu sang trọng (vân đá, gỗ tự nhiên, kính phản quang) trước khi triển khai bản vẽ thi công.',
      },
    ],
  },

  // Before / After Section
  compare: {
    eyebrow: 'So Sánh Trực Quan',
    title: 'Từ Bản Vẽ Kỹ Thuật Sang Trực Quan Hóa Không Gian',
    subtitle: 'Kéo thanh trượt để so sánh sự đối lập giữa bản vẽ thiết kế mặt bằng kỹ thuật 2D và mô hình mặt bằng 3D kiến tạo bởi công nghệ AI.',
    badgeLeft: 'Bản vẽ mặt bằng 2D CAD',
    badgeRight: 'Mặt bằng 3D không gian AI',
    explanatoryText: 'Bằng cách sử dụng các nét vẽ vector kỹ thuật làm đường dẫn hình học điều khiển (ControlNet), mô hình AI định vị chính xác độ cao tường, tính toán ánh sáng chiếu rọi từ loggia, mô phỏng sàn gỗ bóng bẩy và sắp đặt nội thất khớp chuẩn từng centimet.',
    disclaimer: 'QUY TRÌNH NHẤT QUÁN: Hệ thống trực quan hóa được áp dụng đồng bộ cho toàn bộ 6 tầng để đảm bảo tính liên tục của hồ sơ thiết kế.',
  },

  // Floor Breakdown Section
  floors: {
    eyebrow: 'Khám Phá Chi Tiết',
    title: 'Mô Hình Mặt Bằng 3D Hiện Đại Cho Cả 6 Tầng',
    subtitle: 'Mỗi tầng đều được bóc tách trực tiếp từ bản vẽ cơ sở để thiết lập phối cảnh không gian nội - ngoại thất chi tiết dành cho chủ đầu tư.',
    spatialTitle: 'Bóc Tách Không Gian',
    items: [
      {
        level: 'Tầng 1',
        title: 'Mặt Bằng Tầng 1: Gara & Tiện Ích',
        image: assets.floor1,
        description: 'Không gian nền móng của ngôi biệt thự phố phục vụ cho phương tiện đi lại, phòng dịch vụ giặt là và trục giao thông đứng.',
        details: ['Gia đình đỗ xe (26.6 m²)', 'Khu vực giặt, là (10.5 m²)', 'Kho chứa đồ gỗ (4.5 m²)', 'Phòng ngủ nhỏ + Sân sau', 'Lõi thang máy & thang bộ']
      },
      {
        level: 'Tầng 2',
        title: 'Mặt Bằng Tầng 2: Phòng Khách & Bếp',
        image: assets.floor2,
        description: 'Trung tâm sinh hoạt chung, nơi kết nối phòng khách liên thông bếp đảo hiện đại cùng tiểu cảnh sân vườn sinh thái phía trước.',
        details: ['Phòng khách rộng (33.5 m²)', 'Bếp & Phòng ăn hiện đại', 'Sân vườn tiểu cảnh (18.6 m²)', 'Vách kính thang máy panorama', 'Ban công đón sáng tự nhiên']
      },
      {
        level: 'Tầng 3',
        title: 'Mặt Bằng Tầng 3: Phòng Ngủ Master Suite',
        image: assets.floor3,
        description: 'Tận hưởng tiện ích đẳng cấp như phòng khách sạn 5 sao với không gian phòng ngủ rộng lớn liền kề tủ âm tường trưng bày độc bản.',
        details: ['Giường ngủ Master (30.7 m²)', 'Khu thay đồ VIP (18.4 m²)', 'Phòng tắm ốp đá cẩm thạch', 'Bồn tắm nằm cao cấp', 'Khu vực loggia ban công rộng']
      },
      {
        level: 'Tầng 4',
        title: 'Mặt Bằng Tầng 4: Phòng Ngủ Con & Thông Tầng',
        image: assets.floor4,
        description: 'Hai phòng ngủ khép kín tiện nghi dành cho các thành viên trong gia đình kết nối mượt mà qua lõi thông tầng ngập tràn khí trời.',
        details: ['Phòng ngủ con số 2 (30.7 m²)', 'Phòng ngủ con số 3 (18.4 m²)', 'Các khu vệ sinh riêng biệt', 'Giếng trời đối lưu không khí', 'Ban công ngắm cảnh thoáng đãng']
      },
      {
        level: 'Tầng 5',
        title: 'Mặt Bằng Tầng 5: Phòng Thờ & Phòng Ngủ Khách',
        image: assets.floor5,
        description: 'Nơi bố trí không gian thờ cúng tổ tiên tôn nghiêm theo phong thủy truyền thống Á-Đông của người Việt bên cạnh phòng ngủ dự phòng.',
        details: ['Phòng thờ tổ nghiêm trang (21.1 m²)', 'Phòng ngủ khép kín (28.7 m²)', 'Phòng tắm tiện nghi sang trọng', 'Khe thông gió hút gió tự nhiên', 'Hiên sảnh đệm ngoài trời']
      },
      {
        level: 'Tầng 6',
        title: 'Mặt Bằng Tầng 6: Phòng Gym & Sân Vườn Mái',
        image: assets.floor6,
        description: 'Không gian nghỉ ngơi thể thao trên cao kết hợp vườn sinh thái xanh tươi, khu vực giặt phơi sấy công nghệ cao và phòng ngắm cảnh.',
        details: ['Phòng tập thể thao Gym (17.7 m²)', 'Sân vườn mái sinh thái (42.2 m²)', 'Kho kỹ thuật đa năng', 'Hiên thư giãn thưởng trà ngoài trời', 'Hệ thống cây xanh cảnh quan']
      }
    ],
  },

  // Technical Plans Section
  plans: {
    eyebrow: 'Hồ Sơ Kỹ Thuật 2D',
    title: 'Bản Vẽ Thiết Kế Mặt Bằng Gốc',
    subtitle: 'Nền tảng hình học nghiêm ngặt được sử dụng để định hướng cấu trúc không gian cho các thế hệ mô phỏng 3D.',
    captionScale: 'TỶ LỆ: 1/100',
    items: [
      {
        label: 'Mặt Bằng Tầng 1',
        image: assets.plan1,
        caption: 'Xác định rõ định vị xe, phân khu giặt sấy, kích thước hố thang máy và lộ giới cổng rào mặt phố.',
      },
      {
        label: 'Mặt Bằng Tầng 2',
        image: assets.plan2,
        caption: 'Chi tiết vị trí bếp đảo, bàn ăn 8 ghế, không gian sofa góc phòng khách và mặt hồ nước sân vườn.',
      },
      {
        label: 'Mặt Bằng Tầng 3',
        image: assets.plan3,
        caption: 'Sắp xếp nội thất giường king-size phòng ngủ bố mẹ, tủ quần áo chữ U và vách kính bồn tắm master.',
      },
      {
        label: 'Mặt Bằng Tầng 4',
        image: assets.plan4,
        caption: 'Phân định rõ ranh giới hai phòng ngủ khép kín độc lập, hệ thống hộp kỹ thuật và ban công kính.',
      },
      {
        label: 'Mặt Bằng Tầng 5',
        image: assets.plan5,
        caption: 'Bố trí trục phòng tôn nghiêm hướng ra mặt tiền tài lộc cùng hệ thống giao thông đứng liên tầng.',
      },
      {
        label: 'Mặt Bằng Tầng 6',
        image: assets.plan6,
        caption: 'Đập hộp không gian phòng Gym, bồn cấp thoát nước mặt mái và hàng rào sắt mỹ thuật trang trí cảnh quan.',
      },
    ],
  },

  // Exterior Gallery Section
  exterior: {
    eyebrow: 'Mô phỏng ngoại thất',
    title: 'Giải Pháp Kiến Trúc Ngoại Thất Đẳng Cấp',
    subtitle: 'Vẻ đẹp mặt tiền của công trình biệt thự phố 6 tầng được lột tả tinh tế qua cả hai bối cảnh ánh sáng ban ngày thanh lịch và ban đêm lộng lẫy.',
    items: [
      {
        title: 'Phối Cảnh Ban Ngày',
        vietnameseTitle: 'Ánh sáng ban ngày',
        image: assets.exteriorDay,
        caption: 'Vẻ đẹp thanh khiết ban ngày tôn vinh các khối đá Limestone ốp tự nhiên kết hợp lam trang trí giả gỗ ngoài trời bền bỉ và cây xanh rủ tinh tế.',
        label: 'Bản ngày thanh lịch'
      },
      {
        title: 'Phối Cảnh Ban Đêm',
        vietnameseTitle: 'Ánh sáng hoàng hôn / ban đêm',
        image: assets.exteriorNight,
        caption: 'Công trình lung linh rực rỡ khi hoàng hôn buông xuống nhờ hệ đèn chiếu sáng khe thông minh hắt ngược ấm áp tôn trọn các góc rèm lụa và trần gỗ.',
        label: 'Ban đêm rực rỡ'
      },
      {
        title: 'Mô hình Tổng Thể 3D',
        vietnameseTitle: 'Phát triển hình khối 3D',
        image: assets.fullHouse,
        caption: 'Hình ảnh dựng khối 3D giúp chủ nhà và thầu thi công thấu hiểu toàn bộ khối kiến trúc giật cấp ấn tượng và cách sắp xếp ban công qua từng tầng.',
        label: 'Tổng quan kỹ thuật'
      }
    ],
  },

  // Cinematic Video Section
  video: {
    eyebrow: 'Trải Nghiệm Điện Ảnh',
    title: 'Thước Phim Phối Cảnh Điện Ảnh',
    subtitle: 'Hệ thống AI tự động hóa việc giả lập đường đi của camera, giúp chúng ta lướt tầm mắt từ cổng sảnh qua các ô ban công tràn ngập ánh nến.',
    btnPlay: 'Trải nghiệm video phối cảnh',
    specswatermark: 'PHÂN GIẢI: 1080P MP4 • AI CAMERA MOVEMENT • QUỸ ĐẠO 3D CHUẨN XÁC',
    caption: 'Thước phim là thành quả đột phá từ sự kết hợp của kiến thức bố cục máy quay (camera movement) và thuật toán khuếch tán hình ảnh, giúp chuyển bản vẽ CAD tĩnh thành trải nghiệm chuyển động thực tế sống động.',
  },

  // Video Modal Toolbars
  videoModal: {
    title: 'Thước Phim Mô Phỏng Không Gian Kiến Trúc',
    btnLabel: 'ĐANG CHẠY: VIDEO_PHOI_CANH_01.MP4',
    badBrowser: 'Trình duyệt của bạn chưa hỗ trợ phát video HTML5. Vui lòng tải file tại đây:',
    audioSpec: 'HỆ THỐNG ÂM THANH CHUẨN KIẾN TRÚC',
    screenSpec: 'HỖ TRỢ TRÌNH CHIẾU TOÀN MÀN HÌNH',
    credits: 'CHỈ ĐẠO THIẾT KẾ: PHẠM VŨ NGỌC MÙI • KIẾN TRÚC VIỆT NAM',
  },

  // Workflow Timeline Section
  workflow: {
    eyebrow: 'Quy Trình Thực Hiện',
    title: 'Phương Pháp Trực Quan Hóa Tối Tân',
    subtitle: 'Hành trình chuyên nghiệp kết hợp hồ sơ CAD thiết kế cơ sở và các thuật toán generative AI hàng đầu.',
    steps: [
      {
        step: '01',
        title: 'Tiếp Nhận Bản Vẽ Kỹ Thuật',
        subtitle: 'Bản vẽ mặt bằng CAD cơ bản',
        description: 'Tận thu các file mặt vẽ kỹ thuật 2D CAD mộc gốc để lấy kích thước tổng thể mặt tiền, chiều rộng phòng, chiều dày tường sảnh, vị trí thang máy làm xương sườn cốt lõi.',
      },
      {
        step: '02',
        title: 'Thiết Lập Khung Dẫn Hình',
        subtitle: 'Cấu hình ControlNet thông minh',
        description: 'Sử dụng thuật toán nhận diện đường nét để chuyển bản vẽ vector thành khung không gian 3D, bám theo kết cấu kỹ thuật, hệ cột, dầm, lõi thang và tổ chức không gian.',
      },
      {
        step: '03',
        title: 'Cấu Hình Vật Liệu & Ánh Sáng',
        subtitle: 'Prompts chất liệu cao cấp',
        description: 'Mẫu hóa vật liệu bề mặt: mô tả chi tiết đá tự nhiên xám mờ khò nhám, chỉ trang trí màu đồng phai nghệ thuật, sàn gỗ sồi xước ấm kết hợp rèm voan.',
      },
      {
        step: '04',
        title: 'Chạy Tính Toán Neural',
        subtitle: 'Kết xuất Phối cảnh đa bối cảnh',
        description: 'Hệ thống tự động biên dịch, khử nhiễu hình ảnh, nâng cấp nét siêu phân giải (upscaling) để sinh ra phối cảnh ban ngày sáng sủa và ban tối huyền ảo.',
      },
      {
        step: '05',
        title: 'Giả Lập Máy Quay Di Động',
        subtitle: 'Sinh hoạt cảnh AI Video',
        description: 'Cấy thông số đường máy đẩy mượt mà tiến sát mặt tiền tầng 2 giật cấp, rẽ ngang qua loggia gỗ rủ bóng hoàng hôn chân thực để xuất ra tệp thước phim điện ảnh 1080P.',
      },
      {
        step: '06',
        title: 'Đóng Gói Thuyết Trình Web',
        subtitle: 'Trình bày Hồ sơ số hóa',
        description: 'Tổ chức, dàn trang thành một cổng thuyết trình trực quan trực tuyến cao cấp, giúp khách hàng ký duyệt phương án dễ dàng trên mọi thiết bị di động.',
      },
    ],
  },

  // Final Result / Conclusion Slogan
  finalResult: {
    subtitle: 'Lời Kết Dự Án',
    title: 'Kiến Tạo Trải Nghiệm Thuyết Trình Hiện Đại',
    paragraph: 'Dự án này là lời khẳng định mạnh mẽ về sức mạnh cộng hưởng giữa tư duy kiến trúc khắt khe và công cụ truyền thông tiên tiến bậc nhất. Nhờ sức mạnh của trí tuệ nhân tạo, chúng tôi có thể gửi tới quý khách một bộ tài liệu hình ảnh sống động nhất từ các mặt bằng 3D chân thực cho tới phối cảnh ngoại thất hoàng hôn và thước phim chuyển động thực tế trong thời gian tối ưu mà vẫn giữ vững độ chính xác tuyệt đối của cấu trúc cơ sở.',
    btnVideo: 'Khởi chạy video trình chiếu',
    btnReturn: 'Quay lại bìa dự án',
  },

  // Footer
  footer: {
    studioTitle: 'Văn Phòng Thiết Kế Kiến Trúc Quang House',
    studioDesc: 'Chúng tôi đi đầu trong ứng dụng mô hình kết xuất neural thế hệ mới kết hợp bản vẽ kỹ thuật CAD chuẩn mực để đưa các dự án lên tầm cao biểu tượng trong thời gian tối thiểu.',
    navHeader: 'Cơ Cấu Thuyết Trình',
    creditsHeader: 'Chỉ Đạo Thực Hiện',
    designer: 'Phạm Vũ Ngọc Mùi',
    role: '',
    subtitleCountry: '',
    rights: 'Bản Quyền Thuộc Về Quang House AI Studio. Bảo lưu mọi quyền.',
    btnBackTop: 'Trở về đầu trang',
  }
};
