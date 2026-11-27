export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  updatedAt?: string;
  image: string;
  relatedSlugs?: string[];

  content: BlogContentBlock[];
}

export type BlogContentBlock =
  | { type: "paragraph" | "heading"; text: string }
  | { type: "list"; items: string[] };

export const blogPosts: BlogPost[] = [
  {
    slug: "cach-xoa-background-anh-online",
    title: "Cách xóa background ảnh online miễn phí bằng AI",
    description:
      "Cách xóa nền ảnh trên trình duyệt, kiểm tra kết quả và tải PNG trong suốt; kèm lưu ý về chất lượng ảnh và giới hạn tệp.",
    category: "Xóa nền ảnh",
    date: "2026-08-09",
    updatedAt: "2026-11-27",
    image: "/blog/xoa-background-anh-online.svg",
    relatedSlugs: ["xoa-nen-anh-bang-ai", "cach-tao-anh-png-trong-suot"],

    content: [
      {
        type: "paragraph",
        text:
          "Xóa background ảnh là một trong những nhu cầu phổ biến khi chỉnh sửa hình ảnh. Bạn có thể cần tách người khỏi nền để làm ảnh hồ sơ, xóa nền sản phẩm để đăng bán hàng, hoặc tạo hình ảnh PNG trong suốt phục vụ thiết kế.",
      },

      {
        type: "paragraph",
        text:
          "Trước đây, việc xóa nền thường yêu cầu sử dụng Photoshop hoặc các phần mềm chỉnh sửa ảnh chuyên nghiệp. Người dùng phải tự chọn vùng cần giữ lại, xử lý đường viền và xóa phần nền bằng nhiều công cụ khác nhau. Với công nghệ AI hiện nay, quá trình này có thể được tự động hóa và thực hiện trực tiếp trên trình duyệt.",
      },

      {
        type: "heading",
        text: "Xóa background ảnh online là gì?",
      },

      {
        type: "paragraph",
        text:
          "Xóa background ảnh online là quá trình loại bỏ phần nền phía sau chủ thể trong một bức ảnh bằng công cụ trực tuyến. Sau khi xử lý, phần nền có thể được loại bỏ hoàn toàn và chủ thể được giữ lại với nền trong suốt.",
      },

      {
        type: "paragraph",
        text:
          "Ảnh sau khi xóa nền thường được xuất dưới định dạng PNG để giữ được vùng trong suốt. Bạn có thể đặt chủ thể lên một nền màu khác, sử dụng trong thiết kế hoặc kết hợp với các hình ảnh khác.",
      },

      {
        type: "heading",
        text: "Cách xóa background ảnh bằng AI",
      },

      {
        type: "paragraph",
        text:
          "Với công cụ Xóa Nền Ảnh AI, quá trình xử lý được thiết kế đơn giản để người dùng không cần có kiến thức chuyên sâu về chỉnh sửa hình ảnh.",
      },

      {
        type: "list",
        items: [
          "Mở trang Xóa Nền Ảnh AI trên trình duyệt.",
          "Chọn hình ảnh cần xóa background từ máy tính hoặc điện thoại.",
          "Tải ảnh lên công cụ.",
          "Sau khi ảnh được kiểm tra, công cụ tự bắt đầu nhận diện chủ thể.",
          "Giữ trang mở trong khi AI xử lý; lần đầu có thể cần tải mô hình.",
          "Kiểm tra kết quả sau khi xử lý.",
          "Tải ảnh PNG nền trong suốt về thiết bị nếu kết quả phù hợp.",
        ],
      },

      {
        type: "heading",
        text: "Có thể xóa những loại background nào?",
      },

      {
        type: "paragraph",
        text:
          "Công nghệ nhận diện hình ảnh có thể xử lý nhiều loại nền khác nhau. Hiệu quả phụ thuộc vào chất lượng ảnh, độ tương phản giữa chủ thể và background cũng như mức độ phức tạp của hình ảnh.",
      },

      {
        type: "list",
        items: [
          "Ảnh chân dung có người.",
          "Ảnh sản phẩm bán hàng.",
          "Ảnh vật thể trên nền đơn giản.",
          "Ảnh dùng cho thiết kế quảng cáo.",
          "Ảnh hồ sơ và ảnh đại diện.",
          "Ảnh cần tạo nền trong suốt.",
        ],
      },

      {
        type: "heading",
        text: "Xóa background ảnh bằng AI có ưu điểm gì?",
      },

      {
        type: "paragraph",
        text:
          "Ưu điểm lớn nhất của AI là giảm đáng kể thao tác thủ công. Thay vì phải dùng công cụ chọn vùng hoặc cắt từng phần của hình ảnh, người dùng chỉ cần tải ảnh lên và để hệ thống tự động phân tích.",
      },

      {
        type: "list",
        items: [
          "Không cần cài đặt phần mềm chỉnh sửa ảnh.",
          "Thao tác đơn giản và dễ sử dụng.",
          "Phù hợp với cả máy tính và điện thoại.",
          "Tiết kiệm thời gian khi cần xử lý ảnh nhanh.",
          "Có thể tạo ảnh nền trong suốt để sử dụng cho nhiều mục đích.",
        ],
      },

      {
        type: "heading",
        text: "Xóa nền ảnh có làm giảm chất lượng ảnh không?",
      },

      {
        type: "paragraph",
        text:
          "Việc xóa nền không nhất thiết làm giảm đáng kể chất lượng hình ảnh. Chất lượng kết quả phụ thuộc nhiều vào ảnh gốc, độ phân giải và khả năng nhận diện chủ thể của mô hình AI.",
      },

      {
        type: "paragraph",
        text:
          "Để có kết quả tốt hơn, nên sử dụng ảnh có độ phân giải phù hợp, chủ thể rõ ràng và không bị quá mờ hoặc thiếu sáng.",
      },

      {
        type: "heading",
        text: "Ảnh PNG nền trong suốt dùng để làm gì?",
      },

      {
        type: "paragraph",
        text:
          "Ảnh PNG nền trong suốt rất hữu ích trong thiết kế. Sau khi xóa background, bạn có thể đặt chủ thể lên nhiều nền khác nhau mà không cần thực hiện lại quá trình cắt ảnh.",
      },

      {
        type: "list",
        items: [
          "Thiết kế banner và poster.",
          "Thiết kế hình ảnh sản phẩm.",
          "Tạo ảnh đại diện.",
          "Thiết kế nội dung mạng xã hội.",
          "Làm tài liệu và bài thuyết trình.",
          "Ghép hình và chỉnh sửa ảnh.",
        ],
      },

      {
        type: "heading",
        text: "Xóa nền ảnh trực tiếp trên trình duyệt có an toàn không?",
      },

      {
        type: "paragraph",
        text:
          "Một trong những lợi ích của việc xử lý hình ảnh trực tiếp trên trình duyệt là hạn chế việc phải tải hình ảnh cá nhân lên máy chủ để xử lý. Với Xóa Nền Ảnh AI, quá trình xử lý AI được thực hiện trực tiếp trên thiết bị của người dùng.",
      },

      {
        type: "paragraph",
        text:
          "Điều này đặc biệt hữu ích khi bạn đang xử lý ảnh cá nhân hoặc những hình ảnh không muốn đưa lên các dịch vụ xử lý ảnh bên ngoài.",
      },

      {
        type: "heading",
        text: "Ảnh nào thường cho kết quả tốt hơn?",
      },

      {
        type: "paragraph",
        text:
          "Hãy chọn ảnh còn rõ nét ở đường viền chủ thể, đủ sáng và có khoảng cách màu sắc giữa người hoặc vật thể với nền. Ảnh chụp ngược sáng, chủ thể bị che khuất hoặc áo có màu gần giống phông nền thường khó tách chính xác hơn. Nếu viền tóc hay sản phẩm bị lẹm, thử một ảnh gốc khác với góc chụp và ánh sáng rõ hơn.",
      },

      {
        type: "heading",
        text: "Giới hạn tệp và lần xử lý đầu tiên",
      },

      {
        type: "paragraph",
        text:
          "Công cụ hiện nhận PNG, JPG và WEBP, tối đa 20 MB và 25 megapixel. Ở lần dùng đầu trên trình duyệt, thiết bị cần tải mô hình AI trước khi xử lý; vì vậy hãy giữ trang mở và kiểm tra kết nối mạng nếu trạng thái tải mô hình báo lỗi. Ảnh đầu vào được xử lý trong trình duyệt, còn mô hình là tài nguyên cần tải để chạy công cụ.",
      },

      {
        type: "heading",
        text: "Kết luận",
      },

      {
        type: "paragraph",
        text:
          "Xóa background ảnh online bằng AI là giải pháp thuận tiện cho những người cần tách chủ thể khỏi nền nhưng không muốn sử dụng phần mềm chỉnh sửa ảnh phức tạp. Chỉ với vài thao tác, bạn có thể tạo ảnh nền trong suốt và tiếp tục sử dụng cho thiết kế, công việc hoặc nhu cầu cá nhân.",
      },
    ],
  },

  {
    slug: "xoa-nen-anh-bang-ai",
    title: "Xóa nền ảnh bằng AI hoạt động như thế nào?",
    description:
      "Giải thích cách AI nhận diện chủ thể, tạo vùng mặt nạ để xóa nền và những yếu tố ảnh hưởng đến đường viền kết quả.",
    category: "AI",
    date: "2026-08-08",
    updatedAt: "2026-11-27",
    image: "/blog/xoa-nen-anh-bang-ai.svg",
    relatedSlugs: ["cach-xoa-background-anh-online", "anh-chan-dung-nen-trong-suot"],

    content: [
      {
        type: "paragraph",
        text:
          "Các công cụ xóa nền ảnh bằng AI ngày càng phổ biến vì có thể tự động nhận diện chủ thể trong ảnh và loại bỏ phần background mà không cần người dùng thao tác thủ công.",
      },

      {
        type: "heading",
        text: "AI xóa nền ảnh là gì?",
      },

      {
        type: "paragraph",
        text:
          "AI xóa nền ảnh là công nghệ sử dụng mô hình học máy để phân tích hình ảnh, xác định chủ thể chính và tạo vùng mặt nạ tương ứng. Phần thuộc về chủ thể được giữ lại trong khi vùng background được loại bỏ.",
      },

      {
        type: "heading",
        text: "AI nhận diện chủ thể trong ảnh như thế nào?",
      },

      {
        type: "paragraph",
        text:
          "Khi một hình ảnh được đưa vào mô hình, AI phân tích nhiều đặc điểm khác nhau như hình dạng, đường viền, màu sắc, kết cấu và mối quan hệ giữa các vùng trong ảnh.",
      },

      {
        type: "paragraph",
        text:
          "Từ những thông tin này, mô hình xác định vùng có khả năng là chủ thể và phân biệt với phần nền. Kết quả cuối cùng được sử dụng để tạo ảnh với phần background đã được loại bỏ.",
      },

      {
        type: "heading",
        text: "Xóa nền bằng AI khác gì so với cắt ảnh thủ công?",
      },

      {
        type: "paragraph",
        text:
          "Với phương pháp thủ công, người dùng phải sử dụng các công cụ như Pen Tool, Magic Wand hoặc Quick Selection để xác định vùng cần giữ lại. Quá trình này có thể mất nhiều thời gian, đặc biệt với những hình ảnh có đường viền phức tạp.",
      },

      {
        type: "paragraph",
        text:
          "AI có thể tự động thực hiện phần lớn công việc nhận diện, giúp người dùng tiết kiệm thời gian và phù hợp với những trường hợp cần xử lý ảnh nhanh.",
      },

      {
        type: "heading",
        text: "Những yếu tố ảnh hưởng đến kết quả xóa nền",
      },

      {
        type: "list",
        items: [
          "Độ phân giải của ảnh gốc.",
          "Độ rõ nét của chủ thể.",
          "Mức độ tương phản giữa chủ thể và background.",
          "Độ phức tạp của đường viền.",
          "Ánh sáng và chất lượng ảnh.",
          "Các chi tiết nhỏ như tóc, lông hoặc vật thể trong suốt.",
        ],
      },

      {
        type: "heading",
        text: "Xử lý AI trực tiếp trên trình duyệt có gì khác?",
      },

      {
        type: "paragraph",
        text:
          "Một số công cụ hiện đại có thể đưa mô hình AI xuống trình duyệt để thực hiện quá trình xử lý ngay trên thiết bị của người dùng. Cách tiếp cận này giúp giảm nhu cầu gửi hình ảnh lên máy chủ xử lý.",
      },

      {
        type: "paragraph",
        text:
          "Ngoài lợi ích về quyền riêng tư, xử lý trực tiếp trên trình duyệt còn giúp người dùng chủ động hơn đối với dữ liệu hình ảnh của mình.",
      },

      {
        type: "heading",
        text: "Vì sao AI đôi khi bỏ sót một phần chủ thể?",
      },

      {
        type: "paragraph",
        text:
          "Mô hình phải phân biệt phần cần giữ với nền dựa trên các dấu hiệu trong chính bức ảnh. Tóc bay, kính trong, vật thể mảnh, bóng đổ hoặc hai vùng có màu gần nhau làm ranh giới khó xác định. Ảnh bị nhòe hoặc chủ thể bị cắt sát mép cũng cung cấp ít thông tin hơn. Vì vậy, kết quả tự động là bản tách nền ban đầu cần được xem lại, không phải cam kết mọi pixel đều chính xác.",
      },

      {
        type: "heading",
        text: "Cách đánh giá ảnh sau khi tách nền",
      },

      {
        type: "list",
        items: [
          "Phóng to viền tóc, tai, kính và các chi tiết nhỏ.",
          "Đặt PNG lên nền sáng rồi nền tối để phát hiện viền sót hoặc vùng bị xóa nhầm.",
          "Kiểm tra xem bóng đổ có cần giữ lại cho mục đích sử dụng hay không.",
          "Nếu đường viền sai nhiều, thử ảnh gốc sáng hơn và có tương phản rõ hơn.",
        ],
      },

      {
        type: "heading",
        text: "Kết luận",
      },

      {
        type: "paragraph",
        text:
          "AI giúp tự động hóa quá trình tách chủ thể khỏi background bằng cách phân tích nội dung hình ảnh và tạo vùng mặt nạ phù hợp. Đây là một trong những ứng dụng thực tế dễ thấy nhất của AI trong lĩnh vực xử lý hình ảnh.",
      },
    ],
  },

  {
    slug: "cach-tao-anh-png-trong-suot",
    title: "Cách tạo ảnh PNG nền trong suốt online",
    description:
      "Cách tạo PNG có nền trong suốt từ ảnh JPG, PNG hoặc WEBP và kiểm tra vùng alpha trước khi đưa vào thiết kế.",
    category: "PNG",
    date: "2026-08-07",
    updatedAt: "2026-11-27",
    image: "/blog/anh-png-trong-suot.svg",
    relatedSlugs: ["png-va-jpg-khac-nhau-nhu-the-nao", "cach-xoa-background-anh-online"],

    content: [
      {
        type: "paragraph",
        text:
          "PNG là một trong những định dạng ảnh phổ biến nhất khi cần sử dụng hình ảnh có nền trong suốt. Không giống ảnh JPG thông thường, PNG có thể lưu vùng trong suốt giúp chủ thể dễ dàng đặt lên nhiều background khác nhau.",
      },

      {
        type: "heading",
        text: "Ảnh PNG nền trong suốt là gì?",
      },

      {
        type: "paragraph",
        text:
          "Ảnh PNG nền trong suốt là hình ảnh có một hoặc nhiều vùng không chứa màu nền. Khi đặt hình ảnh này lên một background khác, phần nền trong suốt sẽ hiển thị background phía sau.",
      },

      {
        type: "heading",
        text: "Cách tạo ảnh PNG nền trong suốt online",
      },

      {
        type: "list",
        items: [
          "Chọn hình ảnh cần xử lý.",
          "Tải ảnh lên công cụ xóa nền.",
          "Đợi công cụ tự nhận diện chủ thể sau bước kiểm tra ảnh.",
          "Xem trước trên nền caro để nhận biết khu vực trong suốt.",
          "Tải ảnh PNG về thiết bị.",
        ],
      },

      {
        type: "heading",
        text: "PNG nền trong suốt được sử dụng ở đâu?",
      },

      {
        type: "list",
        items: [
          "Thiết kế logo và nhận diện thương hiệu.",
          "Thiết kế ảnh sản phẩm.",
          "Tạo banner quảng cáo.",
          "Thiết kế bài đăng mạng xã hội.",
          "Tạo ảnh đại diện.",
          "Ghép hình và chỉnh sửa ảnh.",
        ],
      },

      {
        type: "heading",
        text: "PNG có tốt hơn JPG không?",
      },

      {
        type: "paragraph",
        text:
          "Không thể nói PNG luôn tốt hơn JPG vì mỗi định dạng phù hợp với một mục đích khác nhau. PNG phù hợp khi cần nền trong suốt hoặc cần giữ chất lượng hình ảnh ở những vùng có đường nét rõ ràng.",
      },

      {
        type: "paragraph",
        text:
          "JPG thường phù hợp với ảnh chụp và những trường hợp cần kích thước file nhỏ. Nếu bạn cần xóa background và giữ phần nền trong suốt, PNG thường là lựa chọn phù hợp hơn.",
      },

      {
        type: "heading",
        text: "Cách kiểm tra ảnh đã trong suốt thật chưa",
      },

      {
        type: "paragraph",
        text:
          "Mở PNG trong trình chỉnh sửa có nền caro hoặc đặt nó lên một màu nền mới. Nếu vùng nền cũ hiện xuyên qua màu nền phía sau thì kênh alpha đã được giữ. Một số thư viện ảnh hiển thị vùng trong suốt bằng nền trắng, nên chỉ nhìn thumbnail màu trắng chưa đủ để kết luận ảnh bị mất trong suốt.",
      },

      {
        type: "heading",
        text: "Giữ nền trong suốt khi đưa PNG vào thiết kế",
      },

      {
        type: "paragraph",
        text:
          "Sau khi tải tệp PNG, hãy chèn trực tiếp tệp đó vào công cụ thiết kế thay vì chụp màn hình hoặc lưu lại dưới dạng JPG. JPG không lưu vùng alpha nên sẽ biến phần trong suốt thành màu nền. Nếu cần ảnh nhẹ để đăng web và không cần nền trong suốt, hãy xuất thêm một bản JPG riêng từ thiết kế cuối cùng.",
      },

      {
        type: "heading",
        text: "Kết luận",
      },

      {
        type: "paragraph",
        text:
          "Tạo ảnh PNG nền trong suốt online giúp việc thiết kế và chỉnh sửa hình ảnh trở nên thuận tiện hơn. Bạn có thể xóa background, giữ lại chủ thể và sử dụng hình ảnh trên nhiều nền khác nhau.",
      },
    ],
  },

  {
    slug: "xoa-background-anh-bang-dien-thoai",
    title: "Cách xóa background ảnh trên điện thoại",
    description:
      "Các bước chọn ảnh trong thư viện điện thoại, chờ AI chạy trên trình duyệt và lưu PNG sau khi xóa nền.",
    category: "Hướng dẫn",
    date: "2026-08-06",
    updatedAt: "2026-11-27",
    image: "/blog/xoa-background-tren-dien-thoai.svg",
    relatedSlugs: ["cach-xoa-background-anh-online", "cach-tao-anh-png-trong-suot"],

    content: [
      {
        type: "paragraph",
        text:
          "Điện thoại hiện nay có camera chất lượng cao và thường được sử dụng để chụp ảnh sản phẩm, ảnh cá nhân hoặc tạo nội dung. Khi cần tách chủ thể khỏi background, bạn không nhất thiết phải chuyển ảnh sang máy tính.",
      },

      {
        type: "heading",
        text: "Có thể xóa background ảnh trên điện thoại không?",
      },

      {
        type: "paragraph",
        text:
          "Có. Bạn có thể sử dụng trình duyệt trên Android hoặc iPhone để mở công cụ xóa nền ảnh trực tuyến. Không cần cài đặt phần mềm chỉnh sửa ảnh chuyên nghiệp.",
      },

      {
        type: "heading",
        text: "Các bước xóa background ảnh trên điện thoại",
      },

      {
        type: "list",
        items: [
          "Mở trình duyệt Chrome, Safari hoặc trình duyệt bạn thường sử dụng.",
          "Truy cập công cụ Xóa Nền Ảnh AI.",
          "Chọn ảnh từ thư viện điện thoại.",
          "Chờ quá trình nhận diện và xóa nền hoàn tất.",
          "Kiểm tra kết quả.",
          "Tải ảnh PNG về điện thoại.",
        ],
      },

      {
        type: "heading",
        text: "Mẹo để xóa nền ảnh trên điện thoại tốt hơn",
      },

      {
        type: "list",
        items: [
          "Nên sử dụng ảnh có độ phân giải đủ rõ.",
          "Tránh ảnh bị rung hoặc quá mờ.",
          "Chủ thể nên có đường viền tương đối rõ.",
          "Nên sử dụng ảnh đủ sáng.",
          "Không nên phóng to ảnh quá mức trước khi tải lên.",
        ],
      },

      {
        type: "heading",
        text: "Xóa nền ảnh trên Android và iPhone có khác nhau không?",
      },

      {
        type: "paragraph",
        text:
          "Nếu công cụ hoạt động trực tiếp trên trình duyệt thì cách sử dụng cơ bản trên Android và iPhone gần như giống nhau. Bạn chỉ cần mở trình duyệt, chọn ảnh và bắt đầu xử lý.",
      },

      {
        type: "heading",
        text: "Lần đầu dùng trên điện thoại cần lưu ý gì?",
      },

      {
        type: "paragraph",
        text:
          "Ở lần đầu, trình duyệt có thể cần tải mô hình AI trước khi bắt đầu tách nền. Kết nối Wi-Fi ổn định giúp bước này ít bị gián đoạn; hãy để tab mở cho đến khi kết quả xuất hiện. Công cụ nhận ảnh PNG, JPG và WEBP tối đa 20 MB hoặc 25 megapixel. Nếu ảnh lớn hơn giới hạn, hãy xuất một bản có kích thước phù hợp từ ứng dụng ảnh trước khi chọn lại.",
      },

      {
        type: "heading",
        text: "Nếu không thấy ảnh trong thư viện",
      },

      {
        type: "paragraph",
        text:
          "Trên iPhone, chọn mục Ảnh hoặc Tệp trong bảng chọn của Safari tùy nơi lưu ảnh. Trên Android, dùng trình chọn Ảnh hoặc Tệp của trình duyệt. Nếu trình duyệt chỉ được cấp quyền truy cập một số ảnh, hãy chọn ảnh trong phạm vi được cấp quyền hoặc cập nhật quyền truy cập trong cài đặt thiết bị.",
      },

      {
        type: "heading",
        text: "Kết luận",
      },

      {
        type: "paragraph",
        text:
          "Xóa background ảnh trên điện thoại rất thuận tiện khi bạn cần xử lý ảnh nhanh mà không có máy tính. Với công cụ AI trực tuyến, quá trình tách nền có thể được thực hiện chỉ với vài thao tác.",
      },
    ],
  },

  {
    slug: "anh-chan-dung-nen-trong-suot",
    title: "Cách tạo ảnh chân dung nền trong suốt",
    description:
      "Chọn ảnh chân dung dễ tách nền, xem kỹ tóc và viền vai, rồi tải PNG trong suốt để dùng trong hồ sơ hoặc thiết kế.",
    category: "Ảnh chân dung",
    date: "2026-08-05",
    updatedAt: "2026-11-27",
    image: "/blog/anh-chan-dung.svg",
    relatedSlugs: ["xoa-nen-anh-bang-ai", "cach-tao-anh-png-trong-suot"],

    content: [
      {
        type: "paragraph",
        text:
          "Ảnh chân dung nền trong suốt có thể được sử dụng trong nhiều tình huống như thiết kế hồ sơ cá nhân, ảnh đại diện, poster, banner hoặc nội dung mạng xã hội.",
      },

      {
        type: "heading",
        text: "Tại sao nên tạo ảnh chân dung nền trong suốt?",
      },

      {
        type: "paragraph",
        text:
          "Khi background được loại bỏ, bạn có thể đặt ảnh chân dung lên bất kỳ nền màu hoặc hình ảnh nào mà không cần cắt ghép lại từ đầu.",
      },

      {
        type: "heading",
        text: "Cách tạo ảnh chân dung nền trong suốt",
      },

      {
        type: "list",
        items: [
          "Chọn một ảnh chân dung rõ nét.",
          "Tải ảnh lên công cụ xóa nền.",
          "Để AI nhận diện khuôn mặt và cơ thể.",
          "Kiểm tra phần viền của chủ thể.",
          "Tải ảnh PNG nền trong suốt về thiết bị.",
        ],
      },

      {
        type: "heading",
        text: "Ảnh chân dung nào cho kết quả tốt?",
      },

      {
        type: "paragraph",
        text:
          "Ảnh có ánh sáng tốt, chủ thể rõ ràng và độ phân giải phù hợp thường cho kết quả tách nền tốt hơn. Những ảnh quá tối, quá mờ hoặc chủ thể hòa lẫn với background có thể khó xử lý hơn.",
      },

      {
        type: "heading",
        text: "Chọn ảnh chân dung để giữ tóc và viền vai",
      },

      {
        type: "paragraph",
        text:
          "Ưu tiên ảnh lấy nét vào khuôn mặt, đủ sáng và có phông nền khác màu tóc hoặc quần áo. Tránh ảnh tóc hòa vào nền tối, áo trắng trước tường trắng, hoặc ảnh có nhiều vật thể chạm vào đường viền cơ thể. Không cần xóa phông trước bằng ứng dụng khác; hai lần xử lý liên tiếp có thể làm viền tóc mất chi tiết.",
      },

      {
        type: "heading",
        text: "Danh sách kiểm tra trước khi dùng ảnh",
      },

      {
        type: "list",
        items: [
          "Xem tóc mai, tóc bay, tai và gọng kính ở mức phóng to.",
          "Kiểm tra viền cổ áo và vai để phát hiện phần nền còn sót.",
          "Đặt ảnh lên nền có màu tương phản để nhìn rõ quầng sáng.",
          "Lưu kết quả PNG nếu cần giữ vùng trong suốt.",
        ],
      },

      {
        type: "heading",
        text: "Ứng dụng của ảnh chân dung không nền",
      },

      {
        type: "list",
        items: [
          "Ảnh đại diện cá nhân.",
          "Thiết kế hồ sơ.",
          "Banner và poster.",
          "Nội dung mạng xã hội.",
          "Thiết kế thiệp và hình ảnh sự kiện.",
          "Các dự án thiết kế cá nhân.",
        ],
      },

      {
        type: "heading",
        text: "Kết luận",
      },

      {
        type: "paragraph",
        text:
          "Tạo ảnh chân dung nền trong suốt bằng AI giúp tiết kiệm thời gian và giảm các thao tác chỉnh sửa thủ công. Sau khi tách nền, bạn có thể sử dụng ảnh PNG trên nhiều thiết kế khác nhau.",
      },
    ],
  },

  {
    slug: "png-va-jpg-khac-nhau-nhu-the-nao",
    title: "PNG và JPG khác nhau như thế nào?",
    description:
      "So sánh PNG và JPG về vùng trong suốt, cách nén và dung lượng để chọn đúng định dạng cho ảnh sau khi xóa nền.",
    category: "Kiến thức ảnh",
    date: "2026-08-04",
    updatedAt: "2026-11-27",
    image: "/blog/png-va-jpg.svg",
    relatedSlugs: ["cach-tao-anh-png-trong-suot", "cach-xoa-background-anh-online"],

    content: [
      {
        type: "paragraph",
        text:
          "PNG và JPG là hai định dạng hình ảnh rất phổ biến trên Internet. Mỗi định dạng có đặc điểm riêng và phù hợp với những nhu cầu sử dụng khác nhau.",
      },

      {
        type: "heading",
        text: "JPG là gì?",
      },

      {
        type: "paragraph",
        text:
          "JPG là định dạng ảnh phổ biến được sử dụng rộng rãi cho ảnh chụp, website và mạng xã hội. Định dạng này sử dụng phương pháp nén nhằm giảm kích thước file, giúp hình ảnh dễ lưu trữ và tải nhanh hơn.",
      },

      {
        type: "heading",
        text: "PNG là gì?",
      },

      {
        type: "paragraph",
        text:
          "PNG là định dạng ảnh hỗ trợ nền trong suốt và thường được sử dụng cho logo, biểu tượng, hình ảnh thiết kế và các trường hợp cần giữ vùng trong suốt.",
      },

      {
        type: "heading",
        text: "PNG và JPG khác nhau ở điểm nào?",
      },

      {
        type: "list",
        items: [
          "PNG hỗ trợ nền trong suốt, JPG không hỗ trợ.",
          "JPG thường có kích thước file nhỏ hơn PNG.",
          "PNG phù hợp với logo và hình ảnh cần nền trong suốt.",
          "JPG phù hợp với ảnh chụp và hình ảnh cần tối ưu dung lượng.",
          "PNG thường giữ được các đường nét rõ hơn trong những hình ảnh thiết kế.",
        ],
      },

      {
        type: "heading",
        text: "Khi nào nên dùng PNG?",
      },

      {
        type: "list",
        items: [
          "Khi cần ảnh nền trong suốt.",
          "Khi thiết kế logo.",
          "Khi cần tách chủ thể khỏi background.",
          "Khi tạo hình ảnh để ghép vào thiết kế khác.",
          "Khi hình ảnh có nhiều đường nét và vùng màu rõ ràng.",
        ],
      },

      {
        type: "heading",
        text: "Khi nào nên dùng JPG?",
      },

      {
        type: "list",
        items: [
          "Khi lưu ảnh chụp.",
          "Khi cần giảm dung lượng file.",
          "Khi đăng ảnh lên website.",
          "Khi chia sẻ hình ảnh qua Internet.",
          "Khi không cần nền trong suốt.",
        ],
      },

      {
        type: "heading",
        text: "Sau khi xóa nền nên chọn PNG hay JPG?",
      },

      {
        type: "paragraph",
        text:
          "Nếu muốn giữ nền trong suốt sau khi xóa background, PNG là lựa chọn phù hợp. JPG không thể lưu vùng trong suốt nên phần nền sẽ cần được thay bằng một màu hoặc hình ảnh khác.",
      },

      {
        type: "heading",
        text: "Chọn định dạng theo nơi bạn sẽ dùng ảnh",
      },

      {
        type: "list",
        items: [
          "Chọn PNG khi cần đặt chủ thể lên nhiều màu nền, làm logo hoặc tiếp tục chỉnh sửa thiết kế.",
          "Chọn JPG khi ảnh đã có nền cuối cùng, chủ yếu là ảnh chụp và cần tệp nhẹ hơn.",
          "Giữ một bản PNG gốc nếu có thể cần thay nền lại; tạo JPG từ bản thiết kế hoàn tất để chia sẻ.",
        ],
      },

      {
        type: "paragraph",
        text:
          "Kích thước tệp còn phụ thuộc vào độ phân giải và nội dung ảnh, không chỉ riêng phần đuôi. Ảnh PNG có nhiều chi tiết hoặc kích thước lớn vẫn có thể nặng; nếu nền trong suốt không còn cần thiết, một bản JPG xuất ở kích thước phù hợp thường dễ gửi và tải nhanh hơn.",
      },

      {
        type: "heading",
        text: "Kết luận",
      },

      {
        type: "paragraph",
        text:
          "PNG và JPG đều có vai trò riêng trong xử lý hình ảnh. Nếu cần ảnh nền trong suốt sau khi xóa background, hãy sử dụng PNG. Nếu ưu tiên dung lượng nhỏ và sử dụng cho ảnh chụp thông thường, JPG thường là lựa chọn phù hợp.",
      },
    ],
  },
  {
    slug: "cach-tach-nen-anh-san-pham",
    title: "Cách tách nền ảnh sản phẩm để bán hàng online",
    description:
      "Chuẩn bị ảnh sản phẩm, tách nền bằng AI và kiểm tra PNG để dùng trên gian hàng, catalogue hoặc bài đăng bán hàng.",
    category: "Ảnh sản phẩm",
    date: "2026-11-27",
    updatedAt: "2026-11-27",
    image: "/blog/tach-nen-anh-san-pham.svg",
    relatedSlugs: ["chup-anh-de-ai-xoa-nen-tot-hon", "cach-tao-anh-png-trong-suot"],
    content: [
      {
        type: "paragraph",
        text:
          "Ảnh sản phẩm có nền gọn giúp người xem tập trung vào món hàng và giúp bạn linh hoạt hơn khi dàn trang catalogue, banner hoặc bài đăng. Tách nền không thể sửa một bức ảnh chụp thiếu nét, vì vậy bước chọn và chụp ảnh ban đầu vẫn quan trọng.",
      },
      {
        type: "heading",
        text: "Chuẩn bị ảnh sản phẩm trước khi tách nền",
      },
      {
        type: "paragraph",
        text:
          "Đặt sản phẩm trên nền ít chi tiết, dùng ánh sáng đều và giữ máy ảnh ổn định. Nên để sản phẩm cách mép ảnh một khoảng nhỏ để phần viền không bị cắt sát. Nếu vật thể có màu gần giống nền, hãy đổi phông hoặc góc chiếu sáng để tạo tương phản rõ hơn trước khi chụp lại.",
      },
      {
        type: "list",
        items: [
          "Lau sạch sản phẩm và sắp xếp nhãn, nắp, dây hoặc phụ kiện đúng vị trí.",
          "Tránh bóng đổ quá gắt che khuất đường viền.",
          "Chụp đủ sáng để màu sắc và chi tiết không bị bệt.",
          "Giữ toàn bộ sản phẩm trong khung hình, kể cả phần chân hoặc quai nhỏ.",
        ],
      },
      {
        type: "heading",
        text: "Các bước tạo ảnh sản phẩm nền trong suốt",
      },
      {
        type: "list",
        items: [
          "Chọn ảnh gốc rõ nét ở định dạng PNG, JPG hoặc WEBP.",
          "Tải ảnh lên công cụ; sau khi kiểm tra, AI tự bắt đầu xử lý.",
          "Xem trước kết quả trên nền caro và phóng to các cạnh sản phẩm.",
          "Tải PNG nếu muốn giữ vùng trong suốt để ghép vào thiết kế.",
          "Đặt PNG lên nền thiết kế phù hợp và giữ lại bản gốc để chỉnh sửa sau này.",
        ],
      },
      {
        type: "heading",
        text: "Kiểm tra viền và màu sản phẩm sau khi xóa nền",
      },
      {
        type: "paragraph",
        text:
          "Đặc biệt kiểm tra phần tay cầm, quai, chân đế, khe hở và vật liệu trong suốt như chai thủy tinh. Hãy thử đặt PNG trên cả nền sáng lẫn nền tối: quầng màu từ phông cũ thường dễ nhận ra hơn khi đổi nền. Nếu AI xóa nhầm một phần sản phẩm hoặc giữ lại nền ở khe nhỏ, hãy thử ảnh gốc sáng hơn và có tương phản tốt hơn.",
      },
      {
        type: "heading",
        text: "Giữ ảnh đúng với sản phẩm thật",
      },
      {
        type: "paragraph",
        text:
          "Tách nền chỉ thay đổi vùng nền; ảnh bán hàng vẫn nên thể hiện màu sắc, kích thước và phụ kiện đúng với hàng thực tế. Không kéo giãn sản phẩm để lấp đầy khung nếu làm sai tỷ lệ, và không dùng bóng giả khiến người xem hiểu nhầm hình dáng. Khi cần một bộ ảnh đồng nhất, hãy giữ cùng tỷ lệ khung, hướng sáng và khoảng trống quanh sản phẩm.",
      },
      {
        type: "heading",
        text: "Kết luận",
      },
      {
        type: "paragraph",
        text:
          "Một ảnh sản phẩm dễ tách nền thường bắt đầu từ ánh sáng đủ, đường viền rõ và bố cục không bị cắt. Sau khi xuất PNG, kiểm tra lại các chi tiết nhỏ và đặt ảnh lên nền cuối cùng để bảo đảm sản phẩm vẫn tự nhiên, dễ nhìn.",
      },
    ],
  },
  {
    slug: "chup-anh-de-ai-xoa-nen-tot-hon",
    title: "Cách chụp ảnh để AI xóa nền chính xác hơn",
    description:
      "Mẹo chọn ánh sáng, phông nền, khoảng cách và bố cục để AI nhận diện chủ thể rõ hơn khi tách nền ảnh.",
    category: "Mẹo chụp ảnh",
    date: "2026-11-27",
    updatedAt: "2026-11-27",
    image: "/blog/chup-anh-de-ai-xoa-nen-tot-hon.svg",
    relatedSlugs: ["cach-tach-nen-anh-san-pham", "xoa-nen-anh-bang-ai"],
    content: [
      {
        type: "paragraph",
        text:
          "Kết quả tách nền phụ thuộc nhiều vào thông tin có trong ảnh gốc. Một đường viền rõ, ánh sáng đều và khoảng cách màu hợp lý giúp mô hình phân biệt chủ thể với hậu cảnh dễ hơn. Những mẹo dưới đây áp dụng cho cả ảnh người lẫn ảnh vật thể; chúng cải thiện đầu vào chứ không bảo đảm mọi chi tiết đều được giữ hoàn hảo.",
      },
      {
        type: "heading",
        text: "Tạo tương phản giữa chủ thể và phông nền",
      },
      {
        type: "paragraph",
        text:
          "Nếu tóc đen nằm trước phông tối hoặc sản phẩm trắng đặt sát tường trắng, ranh giới giữa hai vùng sẽ khó nhìn. Hãy chọn phông có tông sáng hoặc màu khác với chủ thể. Không nhất thiết phải dùng phông xanh; điều cần thiết là đường viền không hòa vào nền và không bị nhiều họa tiết cắt ngang.",
      },
      {
        type: "heading",
        text: "Dùng ánh sáng mềm và tránh bóng gắt",
      },
      {
        type: "paragraph",
        text:
          "Ánh sáng cửa sổ gián tiếp hoặc nguồn sáng tản đều thường cho bề mặt và cạnh vật thể dễ phân biệt hơn. Nắng gắt có thể tạo bóng đậm, còn thiếu sáng khiến tóc, vải tối và nền dính thành một mảng. Nếu chụp trong nhà, tăng ánh sáng môi trường trước khi tăng độ sáng kỹ thuật số quá mức để hạn chế nhiễu ảnh.",
      },
      {
        type: "heading",
        text: "Giữ khoảng trống quanh chủ thể",
      },
      {
        type: "paragraph",
        text:
          "Đừng cắt sát bàn chân, tóc, quai túi hoặc mép sản phẩm. Một khoảng nền nhỏ quanh chủ thể giúp đường viền có đủ ngữ cảnh và giúp bạn dễ căn ảnh khi ghép vào thiết kế. Nếu vật thể chạm vào mép khung, hãy lùi máy hoặc chụp lại ở khung rộng hơn.",
      },
      {
        type: "list",
        items: [
          "Lấy nét vào chủ thể và giữ máy ổn định.",
          "Tránh vật thể phía sau chồng lên tóc, tay cầm hoặc cạnh sản phẩm.",
          "Không dùng bộ lọc làm mất chi tiết hoặc đổi màu đường viền.",
          "Chọn ảnh gốc có độ phân giải đủ dùng, không phóng lớn ảnh mờ.",
        ],
      },
      {
        type: "heading",
        text: "Khi nào nên chụp lại thay vì thử xóa nền nhiều lần?",
      },
      {
        type: "paragraph",
        text:
          "Nếu chủ thể bị nhòe, mất một phần khỏi khung hình hoặc hòa hoàn toàn với nền, đổi ảnh gốc thường hữu ích hơn việc chạy lại cùng một tệp. Với tóc bay, kính, lưới mỏng và vật liệu trong suốt, hãy chụp thêm một tấm có nền tương phản nhưng vẫn giữ chi tiết tự nhiên. So sánh hai ảnh giúp bạn chọn đầu vào phù hợp nhất.",
      },
      {
        type: "heading",
        text: "Kết luận",
      },
      {
        type: "paragraph",
        text:
          "Ảnh đủ sáng, nét và có ranh giới rõ giúp AI nhận diện chủ thể thuận lợi hơn. Chuẩn bị ảnh tốt trước khi tải lên thường tiết kiệm thời gian chỉnh sửa và cho PNG dễ sử dụng hơn trong bước thiết kế tiếp theo.",
      },
    ],
  },
  {
    slug: "cach-thay-nen-anh-sau-khi-xoa-nen",
    title: "Cách thay nền ảnh sau khi đã xóa nền",
    description:
      "Hướng dẫn dùng ảnh PNG trong suốt để ghép nền mới, căn kích thước và kiểm tra ánh sáng cho bố cục tự nhiên.",
    category: "Hướng dẫn thiết kế",
    date: "2026-11-27",
    updatedAt: "2026-11-27",
    image: "/blog/cach-thay-nen-anh-sau-khi-xoa-nen.svg",
    relatedSlugs: ["cach-tao-anh-png-trong-suot", "png-va-jpg-khac-nhau-nhu-the-nao"],
    content: [
      {
        type: "paragraph",
        text:
          "Sau khi xóa nền, ảnh PNG có thể được đặt lên màu trơn, ảnh phong cảnh hoặc bố cục thiết kế khác. Tệp PNG giữ vùng trong suốt quanh chủ thể, vì vậy phần nền mới có thể nằm phía sau mà không cần cắt lại hình. Quy trình này phù hợp để làm ảnh đại diện, banner, tài liệu hoặc hình ảnh sản phẩm.",
      },
      {
        type: "heading",
        text: "Chuẩn bị hai lớp ảnh",
      },
      {
        type: "paragraph",
        text:
          "Bạn cần một PNG đã tách nền và một màu hoặc hình ảnh muốn dùng làm nền. Mở cả hai trong công cụ chỉnh sửa có hỗ trợ layer; đặt ảnh nền ở lớp dưới, rồi đặt PNG chủ thể ở lớp trên. Nếu công cụ hiển thị nền caro quanh chủ thể, đó thường là cách biểu diễn vùng trong suốt chứ không phải họa tiết thật trong ảnh.",
      },
      {
        type: "heading",
        text: "Các bước ghép nền mới",
      },
      {
        type: "list",
        items: [
          "Tạo khung thiết kế theo kích thước nơi bạn sẽ sử dụng ảnh.",
          "Thêm màu nền hoặc ảnh nền vào lớp dưới cùng.",
          "Chèn PNG trong suốt và căn vị trí, tỷ lệ chủ thể.",
          "Kiểm tra viền tóc, tóc mai, bóng và các vùng nhỏ quanh chủ thể.",
          "Xuất PNG nếu vẫn cần vùng trong suốt; xuất JPG nếu nền đã hoàn tất và không cần alpha.",
        ],
      },
      {
        type: "heading",
        text: "Làm cho chủ thể hòa với nền mới",
      },
      {
        type: "paragraph",
        text:
          "Căn tỷ lệ trước khi chỉnh màu. Nền có ánh sáng từ bên trái nhưng chủ thể được chiếu sáng mạnh từ bên phải có thể khiến ảnh ghép trông không tự nhiên. Chọn nền có tông màu hài hòa, tránh đặt viền sáng trên nền sáng nếu còn quầng từ ảnh cũ, và giữ bóng đổ ở mức phù hợp với phong cách thiết kế. Không cần thêm hiệu ứng nếu mục tiêu là một hình ảnh sạch, dễ đọc.",
      },
      {
        type: "heading",
        text: "Chọn định dạng xuất cuối cùng",
      },
      {
        type: "paragraph",
        text:
          "Giữ PNG khi muốn tiếp tục đổi nền hoặc đặt chủ thể lên nhiều bố cục khác nhau. Khi nền đã được ghép cố định và bạn ưu tiên tệp nhẹ để chia sẻ, có thể xuất một bản JPG riêng. Hãy giữ lại tệp PNG gốc để không phải tách nền lại nếu cần chỉnh thiết kế.",
      },
      {
        type: "heading",
        text: "Kết luận",
      },
      {
        type: "paragraph",
        text:
          "Thay nền sau khi tách ảnh chủ yếu là thao tác xếp lớp: nền ở dưới, PNG chủ thể ở trên. Kiểm tra tỷ lệ, viền và ánh sáng trước khi xuất sẽ giúp ảnh ghép dễ nhìn hơn và giữ đúng độ trong suốt khi cần.",
      },
    ],
  },
  {
    slug: "xu-ly-vien-lem-khi-xoa-nen-anh",
    title: "Cách xử lý ảnh bị lẹm viền sau khi xóa nền",
    description:
      "Tìm nguyên nhân ảnh bị mất chi tiết, còn quầng nền hoặc răng cưa sau khi tách nền và cách cải thiện ảnh đầu vào.",
    category: "Khắc phục lỗi",
    date: "2026-11-27",
    updatedAt: "2026-11-27",
    image: "/blog/xu-ly-vien-lem-khi-xoa-nen-anh.svg",
    relatedSlugs: ["chup-anh-de-ai-xoa-nen-tot-hon", "xoa-nen-anh-bang-ai"],
    content: [
      {
        type: "paragraph",
        text:
          "Ảnh sau khi tách nền đôi khi bị mất một phần tóc hoặc quai sản phẩm, còn viền màu từ hậu cảnh, hay có cạnh răng cưa. Đây thường là dấu hiệu ranh giới chủ thể khó phân biệt trong ảnh gốc. Trước khi dùng PNG, hãy xem kết quả ở kích thước lớn và trên cả nền sáng lẫn nền tối.",
      },
      {
        type: "heading",
        text: "Phân biệt ba lỗi viền thường gặp",
      },
      {
        type: "list",
        items: [
          "Bị lẹm: tóc, tay hoặc một phần sản phẩm bị xóa cùng nền.",
          "Còn quầng: một dải màu của phông cũ vẫn bám quanh chủ thể.",
          "Răng cưa: đường biên trông bậc thang, thường dễ thấy ở ảnh nhỏ hoặc bị phóng lớn.",
        ],
      },
      {
        type: "heading",
        text: "Nguyên nhân và cách cải thiện",
      },
      {
        type: "paragraph",
        text:
          "Nền và chủ thể cùng màu làm AI khó xác định đâu là cạnh cần giữ. Ảnh thiếu sáng, nhòe chuyển động hoặc nén quá mạnh cũng làm mất thông tin đường viền. Hãy thử ảnh gốc có ánh sáng đều, độ nét cao hơn và khoảng cách màu rõ hơn. Với tóc hoặc vật thể mảnh, tránh để chúng chồng lên họa tiết nền hay bị cắt sát khung ảnh.",
      },
      {
        type: "heading",
        text: "Quy trình kiểm tra trước khi sử dụng",
      },
      {
        type: "list",
        items: [
          "Phóng to các vùng dễ lỗi như tóc, lông, ngón tay và dây mảnh.",
          "Đặt PNG lên nền tối rồi nền sáng để nhìn thấy quầng màu.",
          "Nếu mất chi tiết, thử ảnh gốc khác thay vì chỉ phóng lớn kết quả.",
          "Giữ bản gốc và so sánh trước/sau để chắc chủ thể không bị thay đổi ngoài ý muốn.",
        ],
      },
      {
        type: "heading",
        text: "Khi nào nên chấp nhận giới hạn của tách nền tự động?",
      },
      {
        type: "paragraph",
        text:
          "Kính trong, lưới, khói, tóc bay và bóng bán trong suốt có thể không có ranh giới rõ như một vật thể đặc. Công cụ tự động có thể giữ hoặc xóa nhầm một số vùng. Nếu ảnh dùng cho in ấn hoặc quảng cáo cần độ chính xác cao, hãy kiểm tra kỹ và dùng phần mềm có công cụ chỉnh mask thủ công để hoàn thiện những chi tiết mà xử lý tự động chưa giữ đúng.",
      },
      {
        type: "heading",
        text: "Kết luận",
      },
      {
        type: "paragraph",
        text:
          "Viền lẹm hoặc quầng nền thường được cải thiện bằng một ảnh đầu vào rõ và tương phản hơn. Hãy xem PNG trên nhiều màu nền trước khi đăng hoặc ghép thiết kế; với chi tiết bán trong suốt, có thể cần thêm bước chỉnh mask chuyên dụng.",
      },
    ],
  },
  {
    slug: "giam-dung-luong-png-nen-trong-suot",
    title: "Cách giảm dung lượng PNG nền trong suốt",
    description:
      "Giảm kích thước tệp PNG sau khi xóa nền bằng cách chọn đúng kích thước, tối ưu ảnh và giữ nguyên vùng trong suốt.",
    category: "Tối ưu ảnh",
    date: "2026-11-27",
    updatedAt: "2026-11-27",
    image: "/blog/giam-dung-luong-png-nen-trong-suot.svg",
    relatedSlugs: ["png-va-jpg-khac-nhau-nhu-the-nao", "cach-thay-nen-anh-sau-khi-xoa-nen"],
    content: [
      {
        type: "paragraph",
        text:
          "PNG là lựa chọn phù hợp khi cần giữ nền trong suốt, nhưng tệp có thể lớn nếu ảnh có độ phân giải cao hoặc nhiều chi tiết. Trước khi nén, hãy xác định ảnh sẽ được dùng ở đâu: một hình nhỏ trong tài liệu không cần giữ kích thước như ảnh dùng cho in ấn. Chọn đúng kích thước thường giúp giảm dung lượng mà không làm ảnh hiển thị mờ ở mục đích thực tế.",
      },
      {
        type: "heading",
        text: "Giảm kích thước ảnh theo nơi sử dụng",
      },
      {
        type: "paragraph",
        text:
          "Nếu ảnh chỉ xuất hiện ở một khung nhỏ trên trang hoặc bài đăng, hãy xuất bản sao có chiều rộng và chiều cao gần với kích thước hiển thị. Tránh thu nhỏ nhiều lần; giữ một tệp PNG gốc và tạo các bản nhẹ hơn từ bản đó để hạn chế giảm chất lượng qua nhiều lượt lưu.",
      },
      {
        type: "heading",
        text: "Dùng công cụ tối ưu PNG có giữ alpha",
      },
      {
        type: "paragraph",
        text:
          "Một số công cụ có thể nén PNG mà không bỏ vùng alpha trong suốt. Khi chọn công cụ, kiểm tra tùy chọn giữ transparency hoặc alpha channel, rồi mở tệp kết quả trên nền màu để xác nhận. Không phải mọi chế độ giảm dung lượng đều giữ nguyên độ trong suốt; nếu cần dùng cho thiết kế, đừng ghi đè lên tệp gốc trước khi kiểm tra.",
      },
      {
        type: "heading",
        text: "PNG, JPG hay WEBP khi cần tệp nhẹ?",
      },
      {
        type: "list",
        items: [
          "Giữ PNG nếu cần độ tương thích rộng và nền trong suốt.",
          "Chọn JPG nếu nền đã được ghép cố định và không cần vùng alpha.",
          "WEBP hỗ trợ trong suốt ở nhiều công cụ, nhưng hãy kiểm tra khả năng tương thích của nơi nhận ảnh trước khi gửi.",
          "Lưu thêm một bản PNG gốc khi dự án có thể cần thay nền trong tương lai.",
        ],
      },
      {
        type: "heading",
        text: "Kiểm tra tệp sau khi tối ưu",
      },
      {
        type: "paragraph",
        text:
          "Mở ảnh ở kích thước dự kiến để xem cạnh tóc, chữ nhỏ và đường nét mảnh. Đặt ảnh lên nền sáng và tối để chắc phần trong suốt vẫn còn. So sánh cả dung lượng lẫn độ rõ trước khi thay tệp trên website hoặc gửi cho khách hàng.",
      },
      {
        type: "heading",
        text: "Kết luận",
      },
      {
        type: "paragraph",
        text:
          "Muốn PNG nhẹ hơn mà vẫn dùng được nền trong suốt, hãy giảm kích thước theo nơi hiển thị và chọn chế độ nén có giữ alpha. Luôn giữ bản gốc và xác nhận lại viền ảnh trước khi sử dụng tệp đã tối ưu.",
      },
    ],
  },
];

export function getPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
