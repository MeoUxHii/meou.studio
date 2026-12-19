window.MEOU_LEGAL.vi.apps["meou-cli"] = {
  id: "meou-cli",
  name: "MeoU CLI",
  summary: "Công cụ dòng lệnh và tự động hóa",
  effectiveDate: "01/04/2026",
  version: "1.0",

  docs: {
    terms: {
      title: "Điều khoản sử dụng MeoU CLI",
      lead: "Điều khoản này điều chỉnh việc tải về, cài đặt và chạy MeoU CLI, công cụ dòng lệnh và tự động hóa do MeoU Studio phát triển và phát hành.",
      notice: "MeoU CLI thực thi trực tiếp dưới quyền hệ điều hành của bạn. Hãy rà soát kỹ lệnh, thử nghiệm ngoài môi trường production và sao lưu dữ liệu trước khi chạy script.",
      sections: [
        {
          id: "license",
          title: "1. Cấp phép và ưu tiên mã nguồn mở",
          blocks: [
            {
              type: "p",
              text: "Nếu một bản phát hành hoặc kho mã nguồn của MeoU CLI kèm tệp `LICENSE` theo giấy phép mã nguồn mở (như MIT hoặc Apache 2.0), giấy phép đó điều chỉnh các tệp tương ứng và được ưu tiên hơn các hạn chế mâu thuẫn bên dưới."
            },
            {
              type: "p",
              text: "Đối với bản phát hành hoặc tệp nhị phân độc quyền, MeoU Studio cấp cho bạn giấy phép có giới hạn, không độc quyền, không chuyển nhượng, không cấp phép lại và có thể thu hồi để cài đặt và chạy MeoU CLI trên hệ thống bạn sở hữu hoặc được phép quản trị cho mục đích lập trình và tự động hóa hợp pháp."
            }
          ]
        },
        {
          id: "execution",
          title: "2. Trách nhiệm khi thực thi lệnh",
          blocks: [
            {
              type: "list",
              ordered: false,
              items: [
                { lead: "Quyền hệ thống:", text: "MeoU CLI hoạt động theo quyền của tài khoản người dùng, shell, container hoặc runner CI/CD khởi chạy lệnh. Lệnh có thể đọc, ghi, di chuyển, ghi đè/xóa tệp, đổi cấu hình hoặc gọi tiến trình con." },
                { lead: "Kiểm thử và dry-run:", text: "Trước khi chạy trên production, pipeline tự động, cron job hoặc đường dẫn wildcard, hãy rà soát tham số (dùng `--dry-run` hoặc chế độ xem trước nếu có), thử nghiệm trên môi trường staging và đảm bảo có bản sao lưu mới nhất." },
                { lead: "Bí mật và thông tin xác thực:", text: "Bạn tự chịu trách nhiệm bảo vệ API key, token truy cập, khóa SSH và biến môi trường truyền cho MeoU CLI, tránh để lộ trong lịch sử terminal, log CI hoặc commit mã nguồn." },
                { lead: "Chỉ chạy trên hệ thống được phép:", text: "Chỉ sử dụng MeoU CLI trên tệp, kho mã, máy chủ và API bạn sở hữu hoặc được cấp phép rõ ràng." }
              ]
            }
          ]
        },
        {
          id: "restrictions",
          title: "3. Hành vi bị nghiêm cấm",
          blocks: [
            {
              type: "list",
              ordered: false,
              items: [
                "Dịch ngược hoặc trích xuất mã nguồn từ tệp nhị phân độc quyền trừ khi pháp luật bắt buộc hoặc giấy phép mã nguồn mở cho phép.",
                "Phân phối tệp nhị phân bị chỉnh sửa, bản fork độc hại giả danh MeoU CLI chính thức hoặc tái phân phối thương mại trái phép.",
                "Sử dụng MeoU CLI để truy cập trái phép, tấn công từ chối dịch vụ, phát tán mã độc hoặc thu thập dữ liệu trái luật."
              ]
            }
          ]
        },
        {
          id: "updates-termination",
          title: "4. Cập nhật, thay đổi không tương thích và chấm dứt",
          blocks: [
            {
              type: "p",
              text: "MeoU Studio có thể vá lỗi, loại bỏ cờ lệnh cũ, thay đổi định dạng đầu ra hoặc ngừng hỗ trợ phiên bản. Hãy cố định (pin) phiên bản cụ thể trong script tự động và đọc release notes trước khi nâng cấp. Bạn có thể gỡ cài đặt bất cứ lúc nào; MeoU Studio có thể thu hồi giấy phép độc quyền khi có vi phạm nghiêm trọng."
            }
          ]
        },
        {
          id: "law",
          title: "5. Bồi thường, luật điều chỉnh và tranh chấp",
          blocks: [
            {
              type: "p",
              text: "Trong phạm vi pháp luật cho phép, bạn đồng ý bồi thường cho MeoU Studio trước các khiếu nại bên thứ ba phát sinh từ lệnh, script hoặc tự động hóa bạn chạy bằng MeoU CLI."
            },
            {
              type: "p",
              text: "Điều khoản này chịu điều chỉnh của pháp luật nước Cộng hòa Xã hội Chủ nghĩa Việt Nam. Tranh chấp được thương lượng thiện chí trong 30 ngày dương lịch qua [[mailto:legal@meoustudio.com|legal@meoustudio.com]], nếu không thành sẽ giải quyết tại tòa án có thẩm quyền tại Việt Nam."
            }
          ]
        }
      ]
    },

    privacy: {
      title: "Chính sách quyền riêng tư MeoU CLI",
      lead: "Cách MeoU CLI xử lý tệp cục bộ, biến môi trường, log lệnh và kết nối mạng tùy chọn. Phát hành bởi MeoU Studio.",
      notice: "MeoU CLI chạy cục bộ dưới tài khoản shell của bạn. MeoU Studio không thu thập mã nguồn, lịch sử terminal hay biến môi trường bí mật của bạn.",
      sections: [
        {
          id: "local-data",
          title: "1. Xử lý cục bộ và thông tin xác thực",
          blocks: [
            {
              type: "table",
              headers: ["Thành phần", "Cách xử lý"],
              rows: [
                ["Tệp workspace & cấu hình", "Chỉ được đọc và sửa trực tiếp trên máy cục bộ hoặc CI/CD runner theo đúng lệnh và tham số bạn chạy."],
                ["Biến môi trường & API key", "Chỉ dùng trong bộ nhớ hoặc cấu hình cục bộ để gọi các endpoint bạn tự cấu hình. Không gửi về MeoU Studio."],
                ["Log và stdout/stderr", "Ghi cục bộ ra terminal hoặc tệp log bạn chỉ định. Hãy kiểm tra cài đặt lưu log trên CI/CD để tránh lộ khóa bí mật."]
              ]
            }
          ]
        },
        {
          id: "network",
          title: "2. Kết nối mạng ra ngoài",
          blocks: [
            {
              type: "p",
              text: "Nếu bạn chạy lệnh kết nối tới registry, API, máy chủ cập nhật hoặc dịch vụ ngoài, các yêu cầu đó sẽ rời thiết bị và chịu điều chỉnh bởi chính sách riêng tư của dịch vụ đích. Nếu cài MeoU CLI qua trình quản lý gói bên thứ ba, thống kê tải xuống thuộc chính sách của registry đó."
            }
          ]
        },
        {
          id: "support-rights",
          title: "3. Hỗ trợ và quyền của bạn",
          blocks: [
            {
              type: "p",
              text: "Trước khi gửi báo lỗi hoặc email tới [[mailto:legal@meoustudio.com|legal@meoustudio.com]], hãy che/xóa token, khóa bí mật, mã nguồn riêng tư và dữ liệu cá nhân trong log đính kèm. Bạn có thể yêu cầu truy cập hoặc xóa dữ liệu cá nhân đã gửi cho chúng tôi trong 30 ngày dương lịch."
            }
          ]
        }
      ]
    },

    copyright: {
      title: "Bản quyền & SHTT MeoU CLI",
      lead: "Quyền sở hữu bản quyền, phạm vi giấy phép mã nguồn mở, quyền sở hữu script của bạn và báo cáo vi phạm cho MeoU CLI.",
      notice: "© 2026 MeoU Studio. Bảo lưu mọi quyền, trừ các thành phần được phát hành rõ ràng theo giấy phép mã nguồn mở.",
      sections: [
        {
          id: "ownership",
          title: "1. Quyền sở hữu phần mềm và thương hiệu",
          blocks: [
            {
              type: "p",
              text: "Mã nguồn độc quyền, tệp nhị phân dựng sẵn, thương hiệu, tài liệu và tên gọi **MeoU CLI** thuộc sở hữu của MeoU Studio (hoặc bên cấp phép). Việc phân phối lại bản đã chỉnh sửa không được dùng tên MeoU CLI hay nhãn hiệu MeoU Studio theo cách hàm ý bản chính thức."
            }
          ]
        },
        {
          id: "user-scripts",
          title: "2. Quyền sở hữu mã và script của bạn",
          blocks: [
            {
              type: "p",
              text: "Bạn giữ toàn bộ quyền sở hữu trí tuệ đối với kho mã nguồn, tệp cấu hình và script tự động hóa bạn quản lý hoặc chạy bằng MeoU CLI."
            }
          ]
        },
        {
          id: "oss",
          title: "3. Thành phần mã nguồn mở",
          blocks: [
            {
              type: "p",
              text: "Các thư viện mã nguồn mở và văn bản giấy phép đi kèm MeoU CLI được ghi trong tệp `LICENSE` và `THIRD_PARTY_NOTICES` của bản phát hành (hoặc lệnh xem giấy phép nếu có). Tuyên bố này không hạn chế quyền mà các giấy phép đó cấp."
            }
          ]
        },
        {
          id: "reporting",
          title: "4. Báo cáo vi phạm",
          blocks: [
            {
              type: "p",
              text: "Báo cáo nghi ngờ vi phạm SHTT liên quan tới MeoU CLI tới [[mailto:legal@meoustudio.com|legal@meoustudio.com]] kèm thông tin liên hệ, bằng chứng quyền, phiên bản CLI chính xác và cam kết thiện chí."
            }
          ]
        }
      ]
    },

    disclaimer: {
      title: "Từ chối trách nhiệm MeoU CLI",
      lead: "Rủi ro thao tác phá hủy dữ liệu, trách nhiệm chạy script, miễn trừ bảo đảm và trần trách nhiệm cho MeoU CLI.",
      notice: "MeoU CLI được cung cấp \"NGUYÊN TRẠNG\" (AS IS) và \"THEO KHẢ NĂNG SẴN CÓ\" (AS AVAILABLE). Các lệnh thực thi có thể chỉnh sửa/xóa vĩnh viễn tệp tin, phát sinh phí API bên ngoài hoặc làm gián đoạn production.",
      sections: [
        {
          id: "destructive-risk",
          title: "1. Rủi ro thay đổi hệ thống và tự động hóa",
          blocks: [
            {
              type: "p",
              text: "Vì MeoU CLI chạy trực tiếp trong shell hoặc CI/CD của bạn, tham số sai, wildcard glob, symlink, biến môi trường nhầm, nâng cấp phiên bản hoặc lỗi script có thể ghi đè, làm hỏng hay xóa vĩnh viễn tệp, thay đổi trạng thái hệ thống hoặc tiêu tốn hạn mức API tính phí."
            },
            {
              type: "p",
              text: "Bạn tự chịu trách nhiệm rà soát hành vi lệnh, cố định phiên bản trên production, cấp quyền tối thiểu (least privilege) cho token/tài khoản và kiểm tra bản sao lưu trước khi chạy."
            }
          ]
        },
        {
          id: "warranties-liability",
          title: "2. Miễn trừ bảo đảm và trần trách nhiệm",
          blocks: [
            {
              type: "p",
              text: "Trong phạm vi tối đa pháp luật cho phép, MeoU Studio từ chối mọi bảo đảm (khả năng thương mại, phù hợp mục đích cụ thể, tương thích mọi shell/hệ điều hành/API) và không chịu trách nhiệm đối với thiệt hại gián tiếp, ngẫu nhiên, hệ quả hoặc trừng phạt như downtime, mất dữ liệu, lộ khóa bí mật từ log người dùng hoặc chi phí cloud phát sinh."
            },
            {
              type: "p",
              text: "Tổng trách nhiệm cộng dồn liên quan tới MeoU CLI không vượt quá số phí bạn thực tế đã trả trực tiếp cho MeoU Studio đối với MeoU CLI trong 12 tháng trước khiếu nại (hoặc mức tối thiểu luật định cho bản miễn phí/mã nguồn mở). Các ngoại lệ bắt buộc về gian lận, cố ý gây thiệt hại hoặc quyền không thể từ bỏ vẫn giữ nguyên."
            }
          ]
        },
        {
          id: "high-risk",
          title: "3. Hệ thống an toàn trọng yếu",
          blocks: [
            {
              type: "p",
              text: "Không triển khai MeoU CLI để điều khiển thiết bị y tế, hệ thống hỗ trợ sự sống, hàng không, cơ sở hạt nhân, hạ tầng khẩn cấp hoặc môi trường an toàn tuyệt đối khác."
            }
          ]
        }
      ]
    }
  }
};
