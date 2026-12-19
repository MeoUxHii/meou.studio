window.MEOU_LEGAL.vi.apps["meou-magic"] = {
  id: "meou-magic",
  name: "MeoU Magic",
  summary: "Ứng dụng tiện ích và xử lý media",
  effectiveDate: "01/04/2026",
  version: "1.0",

  docs: {
    terms: {
      title: "Điều khoản sử dụng MeoU Magic",
      lead: "Điều khoản này điều chỉnh việc cài đặt và sử dụng MeoU Magic, ứng dụng tiện ích và xử lý media do MeoU Studio phát triển và phát hành.",
      notice: "MeoU Magic được cấp phép sử dụng, không phải bán đứt. Khi cài đặt hoặc dùng MeoU Magic, bạn đồng ý với Điều khoản này cùng [[#meou-magic/privacy|Chính sách quyền riêng tư MeoU Magic]] và [[#meou-magic/disclaimer|Từ chối trách nhiệm MeoU Magic]].",
      sections: [
        {
          id: "license",
          title: "1. Cấp phép sử dụng",
          blocks: [
            {
              type: "p",
              text: "Với điều kiện tuân thủ Điều khoản này, MeoU Studio cấp cho bạn giấy phép có giới hạn, không độc quyền, không chuyển nhượng, không cấp phép lại và có thể thu hồi để cài đặt và sử dụng MeoU Magic trên thiết bị thuộc quyền sở hữu hoặc kiểm soát hợp pháp của bạn cho các tác vụ tiện ích, chỉnh sửa, chuyển đổi và quy trình làm việc hợp pháp."
            },
            {
              type: "p",
              text: "Mọi quyền không được cấp rõ ràng thuộc bảo lưu của MeoU Studio. Bạn phải đủ năng lực hành vi dân sự hoặc có sự chấp thuận của cha mẹ/người giám hộ."
            }
          ]
        },
        {
          id: "content-rules",
          title: "2. Tệp đầu vào và xử lý hợp pháp",
          blocks: [
            {
              type: "list",
              ordered: false,
              items: [
                { lead: "Quyền với tệp nguồn:", text: "Bạn phải sở hữu hoặc có quyền hợp lệ đối với mọi hình ảnh, tài liệu, tệp media hay tài sản bạn nhập vào và xử lý bằng MeoU Magic." },
                { lead: "Xử lý hàng loạt và ghi đè:", text: "Tinh chỉnh tự động, chuyển đổi hoặc xuất tệp có thể làm đổi chất lượng, cấu trúc tệp hoặc metadata. Hãy giữ bản sao gốc nguyên vẹn trước khi chạy thao tác phá hủy hoặc hàng loạt." },
                { lead: "Cấm sử dụng gian dối hoặc trái luật:", text: "Không dùng MeoU Magic để làm giả giấy tờ chính thức, mạo danh lừa đảo, xóa thông tin quản lý bản quyền trái phép hoặc tạo nội dung vi phạm pháp luật." }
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
                "Dịch ngược, biên dịch ngược, tháo rời hoặc trích xuất mã nguồn các phần độc quyền của MeoU Magic trừ trường hợp pháp luật bắt buộc cho phép.",
                "Phân phối lại, tạo bản gương, bán lại, cho thuê, đóng gói lại hoặc phát tán bản dựng trái phép/bẻ khóa của MeoU Magic.",
                "Vượt qua cơ chế xác thực giấy phép, giới hạn sử dụng hoặc bảo vệ kỹ thuật.",
                "Xóa hoặc sửa thông báo bản quyền, nhãn hiệu hoặc giấy phép mã nguồn mở đi kèm MeoU Magic."
              ]
            }
          ]
        },
        {
          id: "billing-updates",
          title: "4. Thanh toán, cập nhật và chấm dứt",
          blocks: [
            {
              type: "p",
              text: "Các giao dịch mua hoặc gói đăng ký qua kho ứng dụng hoặc cổng thanh toán bên thứ ba tuân theo quy định thanh toán, gia hạn, hủy, thuế và hoàn tiền của nền tảng đó cùng luật bảo vệ người tiêu dùng bắt buộc."
            },
            {
              type: "p",
              text: "MeoU Studio có thể cập nhật, thay đổi tính năng hoặc ngừng cung cấp MeoU Magic với thông báo hợp lý khi khả thi. Bạn có thể ngừng sử dụng bằng cách gỡ cài đặt; MeoU Studio có quyền thu hồi giấy phép khi bạn vi phạm nghiêm trọng."
            }
          ]
        },
        {
          id: "law",
          title: "5. Bồi thường, luật điều chỉnh và tranh chấp",
          blocks: [
            {
              type: "p",
              text: "Trong phạm vi pháp luật cho phép, bạn đồng ý bồi thường cho MeoU Studio trước các khiếu nại bên thứ ba phát sinh từ tài sản bạn xử lý trái phép hoặc việc vi phạm Điều khoản này."
            },
            {
              type: "p",
              text: "Điều khoản này chịu sự điều chỉnh của pháp luật nước Cộng hòa Xã hội Chủ nghĩa Việt Nam. Tranh chấp được thương lượng thiện chí trong 30 ngày dương lịch qua [[mailto:legal@meoustudio.com|legal@meoustudio.com]], nếu không thành sẽ giải quyết tại tòa án có thẩm quyền tại Việt Nam."
            }
          ]
        }
      ]
    },

    privacy: {
      title: "Chính sách quyền riêng tư MeoU Magic",
      lead: "Cách MeoU Magic xử lý tệp được chọn, media và thông tin chẩn đoán. Phát hành bởi MeoU Studio.",
      notice: "MeoU Magic chỉ xử lý những tệp bạn trực tiếp chọn. MeoU Studio không bán tệp tin hay dữ liệu cá nhân của bạn.",
      sections: [
        {
          id: "file-handling",
          title: "1. Xử lý tệp tin và media",
          blocks: [
            {
              type: "table",
              headers: ["Nhóm dữ liệu", "Cách xử lý"],
              rows: [
                ["Tệp & media đã chọn", "Chỉ được truy cập để thực hiện thao tác chuyển đổi, tinh chỉnh hoặc tiện ích bạn yêu cầu. Mặc định xử lý cục bộ trên thiết bị trừ khi bạn chủ động bật tính năng đám mây hoặc bên thứ ba (nếu có)."],
                ["Tệp đệm tạm thời", "Các tệp trung gian có thể được tạo trên thiết bị trong quá trình xử lý và được dọn tự động hoặc khi bạn xóa cache/gỡ ứng dụng."],
                ["Thiết lập & preset", "Lưu cục bộ trên thiết bị để giữ cấu hình làm việc của bạn."]
              ]
            }
          ]
        },
        {
          id: "support-diagnostics",
          title: "2. Hỗ trợ, chẩn đoán và dịch vụ tùy chọn",
          blocks: [
            {
              type: "p",
              text: "Thư tín gửi tới [[mailto:legal@meoustudio.com|legal@meoustudio.com]] hoặc kênh hỗ trợ chỉ dùng để phản hồi bạn. Khi dùng tính năng có kết nối đám mây hoặc bên thứ ba, bạn sẽ được thông báo trước khi tệp rời thiết bị; không gửi dữ liệu mật của bên thứ ba nếu chưa kiểm tra chính sách nhà cung cấp liên quan."
            },
            {
              type: "p",
              text: "Báo cáo lỗi từ hệ điều hành hoặc kho ứng dụng chỉ chứa thông tin phiên bản và sự cố tối thiểu để sửa lỗi."
            }
          ]
        },
        {
          id: "retention-rights",
          title: "3. Thanh toán, lưu trữ và quyền của bạn",
          blocks: [
            {
              type: "p",
              text: "Thanh toán được xử lý trực tiếp bởi kho ứng dụng hoặc đối tác thanh toán; MeoU Studio không thu thập số thẻ đầy đủ. Tệp cục bộ do bạn toàn quyền quản lý. Bạn có thể yêu cầu truy cập, chỉnh sửa hoặc xóa dữ liệu cá nhân MeoU Studio nắm giữ qua [[mailto:legal@meoustudio.com|legal@meoustudio.com]] (phản hồi trong 30 ngày)."
            }
          ]
        }
      ]
    },

    copyright: {
      title: "Bản quyền & SHTT MeoU Magic",
      lead: "Quyền sở hữu trí tuệ đối với MeoU Magic, quyền đối với tệp đầu ra của người dùng, mã nguồn mở và báo cáo vi phạm.",
      notice: "© 2026 MeoU Studio. Bảo lưu mọi quyền. Mã nguồn, tài sản và thương hiệu MeoU Magic thuộc sở hữu của MeoU Studio.",
      sections: [
        {
          id: "app-ownership",
          title: "1. Quyền sở hữu ứng dụng",
          blocks: [
            {
              type: "p",
              text: "Mã phần mềm, thuật toán xử lý, tệp nhị phân, giao diện, preset, tên gọi và tài liệu của **MeoU Magic** là tài sản độc quyền của MeoU Studio (hoặc bên cấp phép), được bảo hộ bởi pháp luật bản quyền và sở hữu trí tuệ."
            }
          ]
        },
        {
          id: "user-outputs",
          title: "2. Tệp gốc và kết quả đầu ra của bạn",
          blocks: [
            {
              type: "p",
              text: "Giữa bạn và MeoU Studio, bạn giữ quyền sở hữu đối với tệp nguồn bạn nhập vào và sản phẩm đầu ra tạo ra từ đó. Việc xử lý nội dung có bản quyền của bên thứ ba không tạo thêm quyền mới cho bạn đối với nội dung đó."
            }
          ]
        },
        {
          id: "oss",
          title: "3. Mã nguồn mở và bên thứ ba",
          blocks: [
            {
              type: "p",
              text: "Thư viện bên thứ ba và thành phần mã nguồn mở trong MeoU Magic chịu sự điều chỉnh của giấy phép tương ứng, liệt kê trong *Giới thiệu / Giấy phép (About / Licenses)* hoặc tài liệu phát hành."
            }
          ]
        },
        {
          id: "reporting",
          title: "4. Báo cáo vi phạm",
          blocks: [
            {
              type: "p",
              text: "Báo cáo nghi ngờ vi phạm SHTT trong MeoU Magic qua [[mailto:legal@meoustudio.com|legal@meoustudio.com]] kèm thông tin liên hệ, bằng chứng sở hữu, phiên bản/vị trí và cam kết thiện chí."
            }
          ]
        }
      ]
    },

    disclaimer: {
      title: "Từ chối trách nhiệm MeoU Magic",
      lead: "Rủi ro biến đổi chất lượng tệp, nghĩa vụ sao lưu, miễn trừ bảo đảm và trần trách nhiệm cho MeoU Magic.",
      notice: "MeoU Magic được cung cấp \"NGUYÊN TRẠNG\" (AS IS) và \"THEO KHẢ NĂNG SẴN CÓ\" (AS AVAILABLE), không kèm bảo đảm nào. Luôn kiểm tra tệp đầu ra trước khi ghi đè hoặc phân phối.",
      sections: [
        {
          id: "processing-risk",
          title: "1. Rủi ro chuyển đổi và chất lượng",
          blocks: [
            {
              type: "p",
              text: "Tinh chỉnh tự động, đổi định dạng, nén, thay đổi kích thước hoặc chạy hàng loạt có thể gây nhiễu ảnh, lệch màu, giảm chất lượng mã hóa, lỗi tương thích hoặc mất metadata (EXIF, color profile, thông tin bản quyền). Luôn kiểm tra kết quả trước khi công bố hay giao cho khách hàng."
            }
          ]
        },
        {
          id: "backups",
          title: "2. Trách nhiệm sao lưu",
          blocks: [
            {
              type: "p",
              text: "Giữ bản sao lưu nguyên vẹn của tệp gốc trước khi chuyển đổi, xử lý hàng loạt hoặc xuất ghi đè. MeoU Studio không chịu trách nhiệm đối với đầu ra bị hỏng hoặc mất tệp nguồn."
            }
          ]
        },
        {
          id: "liability",
          title: "3. Miễn trừ bảo đảm và trần trách nhiệm",
          blocks: [
            {
              type: "p",
              text: "Trong phạm vi tối đa pháp luật cho phép, MeoU Studio từ chối mọi bảo đảm ngầm định và loại trừ trách nhiệm đối với thiệt hại gián tiếp, ngẫu nhiên, đặc biệt, hệ quả hoặc trừng phạt phát sinh từ MeoU Magic."
            },
            {
              type: "p",
              text: "Tổng trách nhiệm cộng dồn không vượt quá số phí bạn thực tế đã thanh toán trực tiếp cho MeoU Studio đối với MeoU Magic trong 12 tháng trước khiếu nại (hoặc mức tối thiểu luật định cho bản miễn phí). Các quyền bắt buộc liên quan đến gian lận, cố ý gây thiệt hại hoặc bảo vệ người tiêu dùng không bị ảnh hưởng."
            }
          ]
        }
      ]
    }
  }
};
