window.MEOU_LEGAL = window.MEOU_LEGAL || {};

window.MEOU_LEGAL.vi = {
  code: "vi",
  label: "VI",
  nativeName: "Tiếng Việt",

  meta: {
    entity: "MeoU Studio",
    email: "legal@meoustudio.com",
    address: "QTSC Building 1, QTSC, Trung My Tay Ward, Ho Chi Minh City, Vietnam",
    effectiveDate: "01/04/2026",
    version: "1.0",
    pageTitle: "MeoU Studio — Pháp lý",
    description: "Tài liệu pháp lý chính thức của MeoU Studio và từng ứng dụng: MeoU Scan, MeoU Magic, MeoU CLI và MeoU Assistant."
  },

  ui: {
    skipLink: "Chuyển tới nội dung",
    brandSection: "Pháp lý",
    langAriaLabel: "Ngôn ngữ",
    printButton: "In / PDF",
    directoryToggle: "Danh mục tài liệu",
    directoryAriaLabel: "Danh mục pháp lý",
    breadcrumbAriaLabel: "Đường dẫn",
    footerNavAriaLabel: "Liên kết pháp lý studio",
    applicationsLabel: "Ứng dụng",
    tocHeading: "Mục lục",
    effectiveLabel: "Hiệu lực",
    versionLabel: "Phiên bản",
    appliesLabel: "Áp dụng cho",
    studioTableDesc: "Chính sách đơn vị phát hành và trang web studio",
    directoryHeaders: ["Chủ thể / Ứng dụng", "Hiệu lực", "Tài liệu"],
    copyrightLine: "© 2026 MeoU Studio. Bảo lưu mọi quyền.",
    docFooterContact: "Câu hỏi hoặc thông báo pháp lý chính thức: [[mailto:legal@meoustudio.com|legal@meoustudio.com]].",
    docNames: {
      overview: "Tổng quan",
      terms: "Điều khoản sử dụng",
      privacy: "Chính sách quyền riêng tư",
      copyright: "Bản quyền & SHTT",
      disclaimer: "Từ chối trách nhiệm"
    },
    docShortNames: {
      terms: "Điều khoản",
      privacy: "Quyền riêng tư",
      copyright: "Bản quyền",
      disclaimer: "Miễn trừ"
    }
  },

  apps: {},

  docs: {
    overview: {
      title: "Tài liệu Pháp lý",
      lead: "MeoU Studio là studio phần mềm độc lập. Mỗi ứng dụng do MeoU Studio phát hành có bộ điều khoản sử dụng, chính sách quyền riêng tư, tuyên bố bản quyền và miễn trừ trách nhiệm tách biệt hoàn toàn.",
      sections: [
        {
          id: "directory",
          title: "1. Danh mục theo Chủ thể và Ứng dụng",
          blocks: [
            {
              type: "p",
              text: "Chọn MeoU Studio để xem chính sách chung của đơn vị phát hành và trang web, hoặc chọn từng ứng dụng bên dưới để đọc bộ văn bản pháp lý độc lập áp dụng riêng cho sản phẩm đó."
            },
            { type: "directory-table" }
          ]
        },
        {
          id: "precedence",
          title: "2. Cách áp dụng văn bản",
          blocks: [
            {
              type: "p",
              text: "Các tài liệu cấp studio điều chỉnh trang web này và trao đổi chung với MeoU Studio. Khi bạn cài đặt hoặc sử dụng một ứng dụng, bộ văn bản riêng của ứng dụng đó sẽ điều chỉnh sản phẩm."
            },
            {
              type: "list",
              ordered: true,
              items: [
                { lead: "Pháp luật bắt buộc:", text: "Các quyền luật định không thể miễn trừ tại nơi bạn cư trú luôn được ưu tiên cao nhất." },
                { lead: "Thỏa thuận riêng hoặc giấy phép mã nguồn mở:", text: "Hợp đồng đã ký bằng văn bản, hoặc giấy phép mã nguồn mở đi kèm bản phát hành cụ thể, ưu tiên hơn các điều khoản chuẩn mâu thuẫn đối với phần tệp tương ứng." },
                { lead: "Tài liệu riêng của ứng dụng:", text: "Điều khoản, Quyền riêng tư, Bản quyền và Miễn trừ trách nhiệm độc lập của từng ứng dụng điều chỉnh ứng dụng đó." },
                { lead: "Tài liệu cấp studio:", text: "Chính sách chung của MeoU Studio điều chỉnh trang web studio, thương hiệu và liên hệ pháp lý." }
              ]
            }
          ]
        },
        {
          id: "contact",
          title: "3. Thông tin đơn vị phát hành",
          blocks: [
            {
              type: "p",
              text: "MeoU Studio hoạt động tại QTSC Building 1, QTSC, Trung My Tay Ward, Ho Chi Minh City, Vietnam. Mọi thông báo pháp lý, yêu cầu dữ liệu cá nhân, câu hỏi cấp phép hoặc báo cáo bản quyền vui lòng gửi tới [[mailto:legal@meoustudio.com|legal@meoustudio.com]] kèm tên ứng dụng và phiên bản liên quan."
            }
          ]
        }
      ]
    },

    terms: {
      title: "Điều khoản sử dụng Studio",
      lead: "Điều khoản này điều chỉnh quyền truy cập trang web MeoU Studio, tài liệu công bố và trao đổi chung cấp studio. Mỗi ứng dụng phần mềm được điều chỉnh bởi Điều khoản sử dụng riêng biệt.",
      notice: "Bằng việc truy cập trang web này hoặc liên hệ với MeoU Studio, bạn đồng ý với Điều khoản này. Để xem điều khoản sản phẩm, chọn ứng dụng tương ứng: [[#meou-scan/terms|MeoU Scan]], [[#meou-magic/terms|MeoU Magic]], [[#meou-cli/terms|MeoU CLI]] hoặc [[#meou-assistant/terms|MeoU Assistant]].",
      sections: [
        {
          id: "scope",
          title: "1. Phạm vi",
          blocks: [
            {
              type: "p",
              text: "Điều khoản này là thỏa thuận giữa bạn và MeoU Studio đối với trang web do studio vận hành, trang pháp lý, thông tin giới thiệu và các trao đổi ngoài sản phẩm. Văn bản này không thay thế điều khoản độc lập của từng ứng dụng."
            }
          ]
        },
        {
          id: "permitted-use",
          title: "2. Quyền sử dụng trang web studio",
          blocks: [
            {
              type: "p",
              text: "Bạn được phép xem, in hoặc dẫn liên kết tới các trang web công khai và tài liệu pháp lý của MeoU Studio cho mục đích cá nhân, đánh giá hoặc tuân thủ. Bạn không được:"
            },
            {
              type: "list",
              ordered: false,
              items: [
                "Can thiệp vào tính khả dụng, toàn vẹn hoặc bảo mật của hạ tầng và trang web studio.",
                "Mạo nhận mối liên hệ chính thức với MeoU Studio hoặc sao chép lại trang web dưới tên khác nhằm gây nhầm lẫn.",
                "Gửi lưu lượng tự động quá mức hoặc khai thác trái phép làm suy giảm khả năng phục vụ người dùng khác."
              ]
            }
          ]
        },
        {
          id: "links",
          title: "3. Liên kết bên thứ ba và kênh phân phối",
          blocks: [
            {
              type: "p",
              text: "Trang web studio có thể dẫn tới kho ứng dụng, kho mã nguồn, dịch vụ tài liệu hoặc kênh hỗ trợ độc lập. Các nền tảng đó hoạt động riêng biệt và chịu điều chỉnh bởi điều khoản cùng chính sách quyền riêng tư của chính họ."
            }
          ]
        },
        {
          id: "changes",
          title: "4. Cập nhật và tính khả dụng",
          blocks: [
            {
              type: "p",
              text: "MeoU Studio có thể chỉnh sửa nội dung trang web và Điều khoản này bất kỳ lúc nào bằng cách cập nhật ngày hiệu lực. Việc tiếp tục sử dụng trang web sau khi công bố đồng nghĩa với việc chấp nhận bản sửa đổi."
            }
          ]
        },
        {
          id: "governing-law",
          title: "5. Luật điều chỉnh và giải quyết tranh chấp",
          blocks: [
            {
              type: "p",
              text: "Điều khoản này chịu sự điều chỉnh của pháp luật nước Cộng hòa Xã hội Chủ nghĩa Việt Nam, không áp dụng quy tắc xung đột pháp luật. Tranh chấp trước hết sẽ được thương lượng thiện chí bằng văn bản trong 30 ngày dương lịch qua [[mailto:legal@meoustudio.com|legal@meoustudio.com]]. Nếu không giải quyết được, tranh chấp sẽ được đưa ra tòa án có thẩm quyền tại Việt Nam."
            },
            {
              type: "p",
              text: "Nếu bất kỳ điều khoản nào vô hiệu, các điều khoản còn lại vẫn giữ nguyên hiệu lực. Việc chưa thực thi một quyền không được xem là từ bỏ quyền đó."
            }
          ]
        }
      ]
    },

    privacy: {
      title: "Chính sách quyền riêng tư Studio",
      lead: "Chính sách này áp dụng cho dữ liệu cá nhân phát sinh qua trang web MeoU Studio và trao đổi email trực tiếp với studio. Mỗi ứng dụng có Chính sách quyền riêng tư riêng biệt.",
      notice: "MeoU Studio tối thiểu hóa dữ liệu và không bán thông tin cá nhân cho bên thứ ba. Xem chính sách dữ liệu riêng từng ứng dụng tại: [[#meou-scan/privacy|MeoU Scan]], [[#meou-magic/privacy|MeoU Magic]], [[#meou-cli/privacy|MeoU CLI]] hoặc [[#meou-assistant/privacy|MeoU Assistant]].",
      sections: [
        {
          id: "data-collected",
          title: "1. Thông tin xử lý ở cấp studio",
          blocks: [
            {
              type: "table",
              headers: ["Nhóm dữ liệu", "Chi tiết"],
              rows: [
                ["Trao đổi trực tiếp", "Họ tên, email và nội dung bạn gửi tới [[mailto:legal@meoustudio.com|legal@meoustudio.com]] hoặc địa chỉ chính thức khác của studio."],
                ["Tùy chọn ngôn ngữ", "Khi bạn đổi ngôn ngữ trên trang này, lựa chọn (`en` hoặc `vi`) chỉ được lưu cục bộ trong `localStorage` của trình duyệt và không gửi về MeoU Studio."],
                ["Nhật ký hosting", "Thông tin yêu cầu kỹ thuật tiêu chuẩn (địa chỉ IP, trình duyệt, thời gian) có thể được đơn vị lưu trữ web tĩnh ghi nhận tạm thời để bảo mật và vận hành ổn định."]
              ]
            }
          ]
        },
        {
          id: "purposes",
          title: "2. Mục đích sử dụng",
          blocks: [
            {
              type: "p",
              text: "Thông tin trao đổi chỉ dùng để phản hồi câu hỏi, xử lý yêu cầu cấp phép/hỗ trợ, giải quyết thông báo bản quyền hoặc quyền dữ liệu và tuân thủ nghĩa vụ pháp luật. Trang web này không chạy hồ sơ quảng cáo hay theo dõi chéo trang."
            }
          ]
        },
        {
          id: "sharing",
          title: "3. Chia sẻ và lưu trữ",
          blocks: [
            {
              type: "p",
              text: "MeoU Studio chỉ chia sẻ thư tín cấp studio với nhà cung cấp hạ tầng thiết yếu (như email hoặc hosting) có nghĩa vụ bảo mật, hoặc khi có yêu cầu hợp pháp từ cơ quan có thẩm quyền. Email chỉ được lưu trong thời gian cần thiết để giải quyết công việc và đáp ứng yêu cầu lưu trữ luật định."
            }
          ]
        },
        {
          id: "rights",
          title: "4. Quyền của bạn",
          blocks: [
            {
              type: "p",
              text: "Theo pháp luật bảo vệ dữ liệu hiện hành tại nơi bạn cư trú, bạn có thể yêu cầu truy cập, chỉnh sửa hoặc xóa dữ liệu cá nhân đã gửi cho MeoU Studio qua [[mailto:legal@meoustudio.com|legal@meoustudio.com]]. Chúng tôi xác minh và phản hồi trong 30 ngày dương lịch (hoặc sớm hơn nếu luật quy định)."
            }
          ]
        },
        {
          id: "updates",
          title: "5. Cập nhật chính sách",
          blocks: [
            {
              type: "p",
              text: "Mọi cập nhật của Chính sách này sẽ được đăng tại đây kèm ngày hiệu lực mới."
            }
          ]
        }
      ]
    },

    copyright: {
      title: "Bản quyền & Sở hữu trí tuệ Studio",
      lead: "Tuyên bố sở hữu đối với tên thương hiệu MeoU Studio, nhận diện hình ảnh, trang web, quyền chung của studio và hướng dẫn báo cáo vi phạm.",
      notice: "© 2026 MeoU Studio. Bảo lưu mọi quyền. Mỗi ứng dụng phát hành cũng có tuyên bố Bản quyền & SHTT độc lập riêng.",
      sections: [
        {
          id: "ownership",
          title: "1. Quyền sở hữu cấp studio",
          blocks: [
            {
              type: "p",
              text: "MeoU Studio sở hữu tên thương hiệu **MeoU Studio**, biểu trưng, Trung tâm Pháp lý này, nội dung trang web và các tài sản độc quyền do studio tạo ra. Các phần mềm phát hành dưới studio bao gồm [[#meou-scan/copyright|MeoU Scan]], [[#meou-magic/copyright|MeoU Magic]], [[#meou-cli/copyright|MeoU CLI]] và [[#meou-assistant/copyright|MeoU Assistant]], trừ thành phần cụ thể phân phối theo giấy phép mã nguồn mở."
            }
          ]
        },
        {
          id: "brand-use",
          title: "2. Sử dụng tên và nhãn hiệu studio",
          blocks: [
            {
              type: "p",
              text: "Không được sử dụng tên gọi, biểu trưng hoặc nhãn hiệu sản phẩm của MeoU Studio theo cách hàm ý được chứng thực, tài trợ hay liên kết chính thức khi chưa có chấp thuận bằng văn bản. Trích dẫn trung thực nhằm nhận diện MeoU Studio hoặc sản phẩm vẫn được phép."
            }
          ]
        },
        {
          id: "feedback",
          title: "3. Góp ý tự nguyện",
          blocks: [
            {
              type: "p",
              text: "Nếu bạn tự nguyện gửi ý tưởng, báo lỗi hoặc đề xuất cải thiện cho MeoU Studio, chúng tôi có thể sử dụng mà không phát sinh nghĩa vụ chi trả hay bảo mật trừ khi có thỏa thuận văn bản riêng."
            }
          ]
        },
        {
          id: "reporting",
          title: "4. Báo cáo vi phạm bản quyền",
          blocks: [
            {
              type: "p",
              text: "Gửi thông báo bằng văn bản về vi phạm bản quyền hoặc nhãn hiệu tới [[mailto:legal@meoustudio.com|legal@meoustudio.com]] gồm:"
            },
            {
              type: "list",
              ordered: true,
              items: [
                "Họ tên đầy đủ, tổ chức (nếu có) và thông tin liên hệ của chủ sở hữu quyền hoặc đại diện được ủy quyền.",
                "Mô tả rõ tác phẩm được bảo hộ kèm bằng chứng sở hữu hợp lý.",
                "Đường dẫn trang web hoặc tên và phiên bản ứng dụng nơi xuất hiện nội dung bị khiếu nại.",
                "Cam kết thiện chí rằng việc sử dụng chưa được phép và thông tin cung cấp là chính xác."
              ]
            },
            {
              type: "p",
              text: "Các thông báo đầy đủ sẽ được rà soát kịp thời và phản hồi hướng xử lý phù hợp."
            }
          ]
        }
      ]
    },

    disclaimer: {
      title: "Từ chối trách nhiệm Studio",
      lead: "Phạm vi miễn trừ bảo đảm và giới hạn trách nhiệm chung đối với trang web MeoU Studio và ấn phẩm của studio. Mỗi ứng dụng có tuyên bố miễn trừ rủi ro riêng.",
      notice: "Nội dung trên trang web MeoU Studio được cung cấp theo nguyên trạng (\"AS IS\") và theo khả năng sẵn có (\"AS AVAILABLE\"), không kèm bảo đảm nào trong giới hạn tối đa pháp luật cho phép.",
      sections: [
        {
          id: "general-info",
          title: "1. Chỉ nhằm mục đích thông tin",
          blocks: [
            {
              type: "p",
              text: "Mô tả chung, tóm tắt tài liệu và thông báo trên trang studio chỉ mang tính thông tin, không cấu thành tư vấn pháp lý, tài chính, thuế, y tế hay kỹ thuật chính thức."
            }
          ]
        },
        {
          id: "warranties",
          title: "2. Miễn trừ bảo đảm",
          blocks: [
            {
              type: "p",
              text: "Trong phạm vi tối đa luật định, MeoU Studio từ chối mọi bảo đảm rõ ràng, ngầm định hoặc theo luật đối với trang web và tài liệu chung, bao gồm khả năng thương mại, sự phù hợp cho mục đích cụ thể, độ chính xác và khả năng truy cập liên tục."
            }
          ]
        },
        {
          id: "liability",
          title: "3. Giới hạn trách nhiệm",
          blocks: [
            {
              type: "p",
              text: "Trong giới hạn tối đa pháp luật cho phép, MeoU Studio không chịu trách nhiệm đối với thiệt hại gián tiếp, ngẫu nhiên, đặc biệt, hệ quả hoặc trừng phạt phát sinh từ việc truy cập hoặc dựa vào thông tin trên trang studio. Không có điều nào loại trừ trách nhiệm không thể miễn trừ theo luật như gian lận, cố ý gây thiệt hại hoặc quyền lợi bắt buộc của người tiêu dùng."
            }
          ]
        },
        {
          id: "force-majeure",
          title: "4. Liên kết ngoài và bất khả kháng",
          blocks: [
            {
              type: "p",
              text: "MeoU Studio không chịu trách nhiệm về tính khả dụng, độ chính xác hay bảo mật của trang web/nền tảng bên thứ ba được dẫn liên kết, cũng như gián đoạn do sự kiện ngoài tầm kiểm soát hợp lý như thiên tai, sự cố hạ tầng hoặc lệnh cơ quan nhà nước."
            }
          ]
        }
      ]
    }
  }
};
