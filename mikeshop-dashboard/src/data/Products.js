const products = [
  {
    _id: "1",
    name: "Áo thun nữ tay lỡ chất cotton su in hình phong cách Hàn Quốc",
    image: "/images/1.png",
    description: "Áo thun nữ tay lỡ, chất liệu cotton su mềm mịn, in hình phong cách Hàn Quốc, dễ phối đồ, phù hợp đi chơi, dạo phố.",
    price: 89,
    countInStock: 10,
    rating: 4.5,
    numReviews: 134
  },
  {
    _id: "2",
    name: "Áo Sơ Mi Dài Tay Nam Nữ Dinoman x Yumi Chất Liệu Cotton Thấm Hút Tốt Mềm Form Oversize Nam Nữ Unisex Trẻ Trung",
    image: "/images/2.png",
    description: "Áo sơ mi dài tay form oversize unisex Dinoman x Yumi, chất liệu cotton mềm mại, thấm hút tốt, phù hợp cho nam nữ phong cách trẻ trung năng động.",
    price: 139,
    countInStock: 15,
    rating: 4.8,
    numReviews: 217
  },
  {
    _id: "3",
    name: "Quần ống rộng nữ 2 da, quần ống rộng suông lưng cao có dây điều chỉnh",
    image: "/images/3.png",
    description: "Quần ống rộng nữ lưng cao, thiết kế suông thoải mái, chất liệu 2 da mềm mại, có dây điều chỉnh phù hợp nhiều dáng người.",
    price: 105,
    countInStock: 20,
    rating: 4.7,
    numReviews: 189
  },
  {
    _id: "4",
    name: "Quần Jean Trắng Ống Rộng TR02 Dáng Baggy Nam Màu Be Chất jeans kaki Dày Dặn Phong Cách Hàn Quốc 2025",
    image: "/images/4.png",
    description: "Quần jean trắng dáng baggy ống rộng, chất liệu jeans kaki dày dặn, màu be trẻ trung, phong cách Hàn Quốc hiện đại.",
    price: 159,
    countInStock: 18,
    rating: 4.6,
    numReviews: 204
  },
  {
    _id: "5",
    name: "Đầm 2 dây nữ đính nơ mặc được 3 kiểu TABISHOP",
    image: "/images/5.png",
    description: "Đầm 2 dây thiết kế đính nơ, có thể mặc theo 3 kiểu khác nhau, chất liệu mát, thích hợp đi tiệc, đi chơi, phong cách nữ tính và siêu xinh.",
    price: 125,
    countInStock: 12,
    rating: 4.9,
    numReviews: 176
  },
  {
    _id: "6",
    name: "Áo Khoác Cardigan Túi Vuông Thêu Nơ FREESHIP Áo Khoác Nỉ Nữ Cổ Tròn Form Rộng Phong Cách Ulzzang",
    image: "/images/6.png",
    description: "Áo khoác cardigan nữ form rộng, chất liệu nỉ ấm áp, thiết kế túi vuông thêu nơ dễ thương, cổ tròn, phù hợp phong cách Ulzzang hiện đại.",
    price: 139,
    countInStock: 14,
    rating: 4.8,
    numReviews: 221
  },
  {
    _id: "7",
    name: "Áo HOODIE BOXY Nam Nữ Áo Khoác Hoodie Chữ Thêu Nổi Vải JJAYS Form Rộng Basic CHP",
    image: "/images/7.png",
    description: "Áo hoodie form boxy rộng unisex, chất vải JJAYS dày dặn, thiết kế chữ thêu nổi nổi bật, phù hợp phong cách basic và năng động.",
    price: 169,
    countInStock: 16,
    rating: 4.7,
    numReviews: 198
  },
  {
    _id: "8",
    name: "Set Bộ Áo Thun Nữ Form Rộng Tay Lỡ + Quần Short Ống Rộng Ulzzang",
    image: "/images/8.png",
    description: "Set đồ nữ gồm áo thun tay lỡ form rộng kết hợp với quần short ống rộng, chất liệu thun cotton su mỏng, phù hợp phong cách Ulzzang năng động và thoải mái.",
    price: 90,
    countInStock: 20,
    rating: 4.8,
    numReviews: 154
  },
  {
    _id: "9",
    name: "Áo Thun AM Nam Nữ Tay Lỡ Form Rộng ALTHOUGH Ullzang",
    image: "/images/9.png",
    description: "Áo thun unisex tay lỡ form rộng, chất liệu cotton su 35/65, thiết kế chữ 'ALTHOUGH' nổi bật, phù hợp phong cách Ulzzang.",
    price: 29000,
    countInStock: 120,
    rating: 4.5,
    numReviews: 11038
  },
  {
    _id: "10",
    name: "Bộ đồ nữ quần đùi áo cộc mặc nhà rẻ đẹp mùa hè set bộ quần áo nữ 3 SIZE 45-75KG bigsize chất thun cotton miumiu",
    image: "/images/10.png",
    description: "Set đồ nữ gồm áo cộc tay và quần đùi, chất liệu thun cotton co giãn, thoáng mát, phù hợp mặc nhà trong mùa hè. Thiết kế đơn giản, dễ thương, phù hợp với nhiều vóc dáng từ 45 đến 75kg.",
    price: 59630,
    countInStock: 50,
    rating: 4.1,
    numReviews: 48
  }
  ,
  {
    _id: "11",
    name: "Áo thun nam nữ unisex tay lỡ, áo phông cotton form rộng AD69 Oversize",
    image: "/images/11.png",
    description: "Áo thun unisex tay lỡ form rộng, chất liệu cotton mềm mại, thiết kế đơn giản phù hợp phong cách đường phố và Ulzzang.",
    price: 36000,
    countInStock: 100,
    rating: 4.5,
    numReviews: 2
  },
  {
    _id: "12",
    name: "Áo sơ mi nam kiểu dáng basic TOPMEN khoác ngoài chất vải kaki cao cấp",
    image: "/images/12.png",
    description: "Áo sơ mi nam kiểu dáng basic, chất liệu vải kaki cao cấp, phù hợp để khoác ngoài, mang lại vẻ trẻ trung và năng động. Thích hợp cho cả đi làm và đi chơi.",
    price: 88000,
    countInStock: 50,
    rating: 4.6,
    numReviews: 13
  },
  {
    _id: "13",
    name: "Áo polo nam thể thao chất vải thun cá sấu phối sọc viền tay cổ Everest 15 màu",
    image: "/images/13.png",
    description: "Áo polo nam thể thao chất vải thun cá sấu, thiết kế phối sọc viền tay và cổ, phù hợp cho các hoạt động thể thao và mặc hàng ngày.",
    price: 57000,
    countInStock: 150,
    rating: 4.8,
    numReviews: 300
  }
  
      
  
  
  
];

export default products;