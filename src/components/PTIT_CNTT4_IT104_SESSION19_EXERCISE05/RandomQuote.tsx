import { useState } from "react";

export default function RandomQuote() {
  const [quote, setQuote] = useState("");
  const quotes = [
    "Học, học nữa, học mãi.",
    "Thất bại là mẹ thành công.",
    "Không gì là không thể.",
    "Kiến tha lâu đầy tổ.",
    "Muốn đi nhanh hãy đi một mình, muốn đi xa hãy đi cùng nhau.",
    "Không có con đường nào đúng cả,chỉ có tự ta biến nó thành lựa chọn đúng",
    "Tôi tư duy, nên tôi tồn tại.",
    "Người không có mục tiêu giống như con thuyền không bánh lái.",
    "Cuộc sống chỉ có thể được hiểu ngược lại, nhưng phải được sống hướng về phía trước.",
    "Biết người là trí tuệ, biết mình là giác ngộ.",
    "Hãy trở thành sự thay đổi mà bạn muốn thấy trong thế giới này.",
    "Tự do không đáng giá nếu nó không bao gồm tự do được mắc sai lầm.",
    "Người hạnh phúc không có tất cả mọi thứ tốt nhất, họ chỉ biến mọi thứ họ có thành tốt nhất.",
    "Hạnh phúc không ở trong của cải, mà ở trong niềm vui của sự thành tựu và sự hứng thú của sáng tạo.",
    "Cuộc đời thực sự rất đơn giản, nhưng chúng ta cứ khăng khăng làm cho nó phức tạp.",
    "Bạn sẽ không bao giờ băng qua đại dương nếu bạn không dám rời bờ.",
    "Tiền không mua được hạnh phúc, nhưng thiếu tiền thì chắc chắn bất hạnh.",
    "Ngủ muộn không hại sức khoẻ, chỉ hại khi mai phải dậy sớm.",
    "Ăn để sống, nhưng nhiều khi sống chỉ để ăn.",
    "Thất bại là mẹ thành công, nhưng nhiều người mồ côi.",
    "Cuộc đời ngắn lắm, cười lên cho dài.",
    "Có công mài sắt… thì mỏi tay.",
    "Đi một ngày đàng, mệt một ngày thân.",
    "Thời gian là vàng, nhưng ngủ nướng còn quý hơn.",
    "Làm biếng cũng là một nghề, chỉ tiếc là không ai trả lương.",
    "Cuộc sống giống như cà phê: đắng hay ngọt là do mình thêm đường.",
  ];
  const handleClick = () => {
    const RandomQuote = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[RandomQuote]);
  };
  return (
    <div>
      <h1>Cau noi truyen cam hung hom nay:</h1>
      <p>{quote}</p>
      <button onClick={handleClick}>Lay cau noi moi</button>
    </div>
  );
}
