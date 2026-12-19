window.MEOU_LEGAL.vi.apps["meou-assistant"] = {
  id: "meou-assistant",
  name: "MeoU Assistant",
  summary: "Ứng dụng trợ lý tương tác tự động",
  effectiveDate: "01/04/2026",
  version: "1.0",

  docs: {
    terms: {
      title: "Điều khoản sử dụng MeoU Assistant",
      lead: "Điều khoản này điều chỉnh việc cài đặt, truy cập và sử dụng MeoU Assistant, ứng dụng trợ lý tương tác do MeoU Studio phát triển và phát hành.",
      notice: "MeoU Assistant tạo ra phản hồi tự động có thể sai sót hoặc thiếu chính xác. Luôn tự kiểm chứng độc lập mọi đầu ra trước khi áp dụng.",
      sections: [
        {
          id: "license",
          title: "1. Cấp phép sử dụng",
          blocks: [
            {
              type: "p",
              text: "Với điều kiện tuân thủ Điều khoản này, MeoU Studio cấp cho bạn giấy phép có giới hạn, không độc quyền, không chuyển nhượng, không cấp phép lại và có thể thu hồi để cài đặt và sử dụng MeoU Assistant trên thiết bị thuộc quyền sở hữu hoặc kiểm soát hợp pháp của bạn cho công việc cá nhân hoặc năng suất nội bộ hợp pháp."
            },
            {
              type: "p",
              text: "MeoU Assistant được cấp phép sử dụng, không phải bán đứt. Mọi quyền không được cấp rõ ràng thuộc bảo lưu của MeoU Studio. Bạn phải đủ năng lực hành vi dân sự hoặc có sự cho phép của cha mẹ/người giám hộ."
            }
          ]
        },
        {
          id: "automated-outputs",
          title: "2. Đầu ra tự động và giám sát của con người",
          blocks: [
            {
              type: "list",
              ordered: false,
              items: [
                { lead: "Tính xác suất:", text: "Câu trả lời, bản nháp, tóm tắt, khuyến nghị hoặc mã nguồn gợi ý được tạo tự động và có thể chứa sai sót sự thật, bỏ sót điều kiện, thông tin lỗi thời hoặc lỗi kỹ thuật tinh vi." },
                { lead: "Rà soát độc lập:", text: "Bạn phải kiểm tra và xác minh mọi đầu ra — đặc biệt là mã nguồn, lệnh shell, văn bản pháp lý/hợp đồng, số liệu tài chính, thông tin y tế hoặc khuyến nghị bảo mật — trước khi chạy, áp dụng hoặc công bố." },
                { lead: "Không phải chuyên gia:", text: "MeoU Assistant là công cụ hỗ trợ phần mềm, không phải luật sư, bác sĩ, kế toán, cố vấn tài chính hay chuyên gia kiểm toán bảo mật có giấy phép." }
              ]
            }
          ]
        },
        {
          id: "third-party-models",
          title: "3. Mô hình bên thứ ba và API key",
          blocks: [
            {
              type: "p",
              text: "Khi MeoU Assistant kết nối tới mô hình AI bên ngoài, dịch vụ đám mây hoặc API key do bạn tự cung cấp (BYOK), yêu cầu của bạn đồng thời chịu điều chỉnh bởi điều khoản, chính sách sử dụng, giới hạn tốc độ, giá cước và chính sách quyền riêng tư của nhà cung cấp đó. Bạn tự chịu trách nhiệm với mọi chi phí phát sinh trên API key hoặc tài khoản của mình."
            }
          ]
        },
        {
          id: "acceptable-use",
          title: "4. Hành vi bị nghiêm cấm",
          blocks: [
            {
              type: "list",
              ordered: false,
              items: [
                "Dùng MeoU Assistant để tạo nội dung lừa đảo, phishing, mã độc, spam, quấy rối, nội dung trái luật hoặc hướng dẫn xâm nhập hệ thống trái phép.",
                "Gửi dữ liệu cá nhân nhạy cảm của bên thứ ba, hồ sơ chịu quản lý chặt hoặc bí mật mật khi chưa có thẩm quyền hợp pháp và chưa kiểm tra chính sách nhà cung cấp liên quan.",
                "Dịch ngược thành phần độc quyền, vượt qua kiểm soát sử dụng/giấy phép hoặc phân phối lại bản dựng trái phép của MeoU Assistant."
              ]
            }
          ]
        },
        {
          id: "updates-law",
          title: "5. Thanh toán, cập nhật, chấm dứt và luật điều chỉnh",
          blocks: [
            {
              type: "p",
              text: "Gói trả phí hoặc mua qua kho ứng dụng chịu sự điều chỉnh của quy định thanh toán, gia hạn, hủy và hoàn tiền của nền tảng tương ứng cùng luật bảo vệ người tiêu dùng bắt buộc. MeoU Studio có thể cập nhật, thay đổi hoặc ngừng hỗ trợ tính năng và tích hợp theo sự thay đổi của mô hình bên ngoài và hệ điều hành."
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
      title: "Chính sách quyền riêng tư MeoU Assistant",
      lead: "Cách MeoU Assistant xử lý câu lệnh, lịch sử trò chuyện, API key và kết nối mô hình bên ngoài tùy chọn. Phát hành bởi MeoU Studio.",
      notice: "Hãy kiểm tra bạn đang dùng mô hình cục bộ hay nhà cung cấp bên ngoài. Khi kết nối API bên thứ ba, câu lệnh sẽ rời khỏi thiết bị của bạn.",
      sections: [
        {
          id: "data-categories",
          title: "1. Câu lệnh, ngữ cảnh và lịch sử cục bộ",
          blocks: [
            {
              type: "table",
              headers: ["Nhóm dữ liệu", "Cách xử lý"],
              rows: [
                ["Câu lệnh & tệp đính kèm", "Chỉ xử lý để tạo phản hồi theo yêu cầu của bạn. MeoU Studio không nhận quyền sở hữu câu lệnh và không dùng hội thoại cục bộ riêng tư của bạn để bán dữ liệu."],
                ["Lịch sử trò chuyện & cài đặt", "Mặc định lưu cục bộ trên thiết bị của bạn trừ khi bạn chủ động bật tính năng đồng bộ hoặc tài khoản ngoài (nếu có)."],
                ["API key do bạn nhập", "Chỉ lưu cục bộ nhằm xác thực yêu cầu từ thiết bị của bạn tới nhà cung cấp bạn đã chọn."]
              ]
            }
          ]
        },
        {
          id: "third-party-providers",
          title: "2. Nhà cung cấp mô hình và API bên ngoài",
          blocks: [
            {
              type: "p",
              text: "Nếu bạn cấu hình MeoU Assistant gửi yêu cầu tới mô hình hoặc cloud API bên thứ ba (ví dụ bằng API key cá nhân), câu lệnh và ngữ cảnh đính kèm sẽ được truyền thẳng tới nhà cung cấp đó và có thể xử lý ngoài lãnh thổ Việt Nam theo chính sách quyền riêng tư, thời hạn lưu trữ và cơ chế tắt huấn luyện của họ. Luôn kiểm tra điều khoản nhà cung cấp trước khi gửi thông tin mật hoặc cá nhân."
            }
          ]
        },
        {
          id: "retention-rights",
          title: "3. Chẩn đoán, lưu trữ và quyền của bạn",
          blocks: [
            {
              type: "p",
              text: "Lịch sử trò chuyện cục bộ do bạn toàn quyền quản lý cho tới khi xóa hoặc gỡ cài đặt. Email gửi tới [[mailto:legal@meoustudio.com|legal@meoustudio.com]] chỉ lưu trong thời gian cần để xử lý yêu cầu hoặc tuân thủ luật định. Bạn có thể yêu cầu truy cập, chỉnh sửa hoặc xóa dữ liệu cá nhân MeoU Studio nắm giữ trong 30 ngày dương lịch."
            },
            {
              type: "p",
              text: "MeoU Assistant không chủ đích hướng đến trẻ em dưới độ tuổi tối thiểu theo luật mà chưa có chấp thuận của cha mẹ/người giám hộ."
            }
          ]
        }
      ]
    },

    copyright: {
      title: "Bản quyền & SHTT MeoU Assistant",
      lead: "Quyền sở hữu MeoU Assistant, quyền với đầu vào và đầu ra của người dùng, điều khoản mô hình bên thứ ba và báo cáo vi phạm.",
      notice: "© 2026 MeoU Studio. Bảo lưu mọi quyền. Phần mềm, giao diện, quy trình đi kèm và thương hiệu MeoU Assistant thuộc MeoU Studio.",
      sections: [
        {
          id: "ownership",
          title: "1. Quyền sở hữu ứng dụng",
          blocks: [
            {
              type: "p",
              text: "Toàn bộ mã nguồn, tệp nhị phân, thiết kế giao diện, quy trình mặc định, tài liệu và tài sản thương hiệu của **MeoU Assistant** thuộc sở hữu của MeoU Studio (hoặc bên cấp phép) và được bảo hộ theo pháp luật bản quyền và sở hữu trí tuệ."
            }
          ]
        },
        {
          id: "inputs-outputs",
          title: "2. Đầu vào và đầu ra của bạn",
          blocks: [
            {
              type: "p",
              text: "Giữa bạn và MeoU Studio, bạn giữ quyền sở hữu đầu vào bạn cung cấp và MeoU Studio không nhận quyền sở hữu đối với đầu ra tạo ra cho bạn. Vì đầu ra tự động có thể giống tác phẩm tồn tại trước hoặc chịu điều khoản mô hình bên thứ ba, bạn tự chịu trách nhiệm rà soát tính hợp lệ bản quyền trước khi khai thác thương mại."
            }
          ]
        },
        {
          id: "oss-reporting",
          title: "3. Mã nguồn mở và báo cáo vi phạm",
          blocks: [
            {
              type: "p",
              text: "Thư viện mã nguồn mở và ghi nhận bên thứ ba đi kèm MeoU Assistant được liệt kê tại *Giới thiệu / Giấy phép (About / Licenses)* hoặc tài liệu phát hành. Báo cáo nghi ngờ vi phạm tới [[mailto:legal@meoustudio.com|legal@meoustudio.com]] kèm thông tin liên hệ, bằng chứng sở hữu, phiên bản/vị trí và cam kết thiện chí."
            }
          ]
        }
      ]
    },

    disclaimer: {
      title: "Từ chối trách nhiệm MeoU Assistant",
      lead: "Miễn trừ độ chính xác phản hồi tự động, không phải tư vấn chuyên môn, rủi ro API bên thứ ba và trần trách nhiệm cho MeoU Assistant.",
      notice: "Đầu ra của MeoU Assistant là gợi ý tự động — không phải sự thật đã kiểm chứng hay tư vấn chuyên môn. Bạn chịu toàn bộ trách nhiệm đối với quyết định và hành động dựa trên đó.",
      sections: [
        {
          id: "accuracy",
          title: "1. Độ chính xác và không dựa dẫm tuyệt đối",
          blocks: [
            {
              type: "p",
              text: "Hệ thống trợ lý tự động có thể bịa trích dẫn, lập luận sai, bỏ sót ràng buộc quan trọng, sinh mã nguồn thiếu an toàn hoặc không chạy được và phản ánh thiên lệch của mô hình nền. Luôn kiểm chứng từ nguồn chính thống và kiểm thử mọi đoạn mã/lệnh trước khi sử dụng."
            }
          ]
        },
        {
          id: "no-advice",
          title: "2. Không phải tư vấn chuyên môn",
          blocks: [
            {
              type: "p",
              text: "Không có nội dung nào từ MeoU Assistant cấu thành tư vấn pháp lý, y tế, tâm lý, thuế, đầu tư, tài chính hay an ninh mạng. Hãy tham khảo chuyên gia có giấy phép trước khi đưa ra quyết định hệ trọng."
            }
          ]
        },
        {
          id: "third-party-api",
          title: "3. Gián đoạn và chi phí nhà cung cấp bên thứ ba",
          blocks: [
            {
              type: "p",
              text: "MeoU Studio không kiểm soát thời gian hoạt động, chất lượng đầu ra, thay đổi giá, ngừng hỗ trợ API, giới hạn tốc độ hay bộ lọc an toàn của nhà cung cấp mô hình bên thứ ba mà bạn kết nối và không chịu trách nhiệm với chi phí API hoặc gián đoạn từ bên thứ ba."
            }
          ]
        },
        {
          id: "liability",
          title: "4. Miễn trừ bảo đảm và trần trách nhiệm",
          blocks: [
            {
              type: "p",
              text: "MeoU Assistant được cung cấp \"NGUYÊN TRẠNG\" (AS IS) và \"THEO KHẢ NĂNG SẴN CÓ\" (AS AVAILABLE). Trong phạm vi tối đa pháp luật cho phép, MeoU Studio từ chối mọi bảo đảm ngầm định và không chịu trách nhiệm đối với thiệt hại gián tiếp, ngẫu nhiên, hệ quả hoặc trừng phạt phát sinh do dựa vào phản hồi của trợ lý."
            },
            {
              type: "p",
              text: "Tổng trách nhiệm cộng dồn liên quan tới MeoU Assistant không vượt quá số phí bạn thực tế đã trả trực tiếp cho MeoU Studio đối với MeoU Assistant trong 12 tháng trước khiếu nại (hoặc mức tối thiểu luật định cho bản miễn phí). Quyền bắt buộc đối với gian lận, cố ý gây thiệt hại hoặc bảo vệ người tiêu dùng không bị ảnh hưởng."
            }
          ]
        }
      ]
    }
  }
};
