import React from "react";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import NightsStayIcon from "@mui/icons-material/NightsStay";
import DeviceThermostatIcon from "@mui/icons-material/DeviceThermostat";
import HighlightBox from "./Highlightbox";

/**
 * TodayHighlights: hiển thị các chỉ số nổi bật hôm nay
 * @param {object} weatherData - dữ liệu hiện tại { temp, sunrise, sunset, name, condition }
 * @param {Array<object>} fiveDayForecast - dữ liệu dự báo 5 ngày (để dùng cho phần biểu đồ)
 */
const TodayHighlights = ({ weatherData, fiveDayForecast }) => {
  if (!weatherData) return null;

  // Lấy ra giờ (HH:MM) cho Sunrise và Sunset
  const formatTime = (timestamp) => {
    if (!timestamp) return '-';
    // Giả sử timestamp là Unix epoch time (seconds) hoặc Milliseconds, 
    // bạn cần đảm bảo định dạng dữ liệu đầu vào. 
    // Nếu là giây, nhân 1000: new Date(timestamp * 1000)
    // Dùng Milliseconds (như trong code ban đầu)
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };


  const highlights = [
    { title: "Temperature", value: `${weatherData.temp}°C`, Icon: DeviceThermostatIcon },
    // **TODO:** Thêm các chỉ số khác (Feels like, Humidity, Wind Speed, UV Index...) nếu có dữ liệu
    // { title: "Feels Like", value: `${weatherData.feels_like}°C`, Icon: DeviceThermostatIcon },
    // { title: "Humidity", value: `${weatherData.humidity}%`, Icon: OpacityIcon },
  ];

  // **Lưu ý:** Component HighlightBox phải được định nghĩa để đoạn code này hoạt động.

  return (
    <div style={{
      backgroundColor: "#4B5563",
      color: "white",
      width: "100%",
      maxWidth: "900px",
      borderRadius: "0.5rem",
      padding: "20px",
      marginTop: "20px",
      display: "flex",
      flexDirection: "column",
      gap: "25px",
      boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
      transition: 'all 0.3s ease-in-out'
    }}>
      <div style={{ fontSize: "22px", fontWeight: 600 }}>Today's Highlights</div>

      {/* Sunrise & Sunset */}
      <div style={{
        backgroundColor: "#374151",
        padding: "20px",
        borderRadius: "0.5rem",
        display: "flex",
        justifyContent: "space-around",
        alignItems: "center",
        transition: 'background-color 0.3s',
      }}>
        <div style={{ textAlign: "center", transition: 'transform 0.2s', cursor: 'default' }}
          className="sunrise-box">
          <WbSunnyIcon style={{ fontSize: "40px", color: '#FDB813' }} />
          <p style={{ fontSize: "14px", marginTop: '5px', color: '#9CA3AF' }}>Sunrise</p>
          <p style={{ fontSize: "20px", marginTop: '2px', fontWeight: 'bold' }}>
            {formatTime(weatherData.sunrise)}
          </p>
        </div>
        <div style={{ textAlign: "center", transition: 'transform 0.2s', cursor: 'default' }}
          className="sunset-box">
          <NightsStayIcon style={{ fontSize: "40px", color: '#6B7280' }} />
          <p style={{ fontSize: "14px", marginTop: '5px', color: '#9CA3AF' }}>Sunset</p>
          <p style={{ fontSize: "20px", marginTop: '2px', fontWeight: 'bold' }}>
            {formatTime(weatherData.sunset)}
          </p>
        </div>
      </div>

      {/* Other Highlights */}
      <div style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "15px",
        justifyContent: "flex-start"
      }}>
        {highlights.map((h, i) => (
          <div
            key={i}
            // Áp dụng hiệu ứng tương tác cho các HighlightBox
            style={{
              transition: 'transform 0.2s, box-shadow 0.2s',
              cursor: 'pointer'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.4)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
            }}
          >
            <HighlightBox title={h.title} value={h.value} Icon={h.Icon} />
          </div>
        ))}
      </div>

      {/* --- Biểu đồ Dự báo 5 Ngày --- */}
      <hr style={{ border: '0', height: '1px', backgroundColor: '#6B7280', margin: '15px 0' }} />
      <div style={{ fontSize: "22px", fontWeight: 600 }}>5-Day Forecast</div>

      {/* Vùng giữ chỗ cho Danh sách 5 ngày (để chọn) */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        backgroundColor: "#374151",
        padding: "10px",
        borderRadius: "0.5rem",
        opacity: 0.7, // Giảm độ mờ để dễ nhận biết đây là placeholder
        fontSize: "16px",
        textAlign: "center"
      }}>
        {/* **TODO:** Thay thế bằng component DaySelector (Dự báo 5 ngày tương tác) */}
        <div style={{ flex: 1 }}>**[Placeholder]** Day 1</div>
        <div style={{ flex: 1 }}>**[Placeholder]** Day 2</div>
        <div style={{ flex: 1 }}>**[Placeholder]** Day 3</div>
        <div style={{ flex: 1 }}>**[Placeholder]** Day 4</div>
        <div style={{ flex: 1 }}>**[Placeholder]** Day 5</div>
      </div>

      {/* Vùng giữ chỗ cho Biểu đồ */}
      <div style={{
        backgroundColor: "#374151",
        padding: "40px 20px",
        borderRadius: "0.5rem",
        minHeight: "200px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "18px",
        fontStyle: "italic",
        color: "#9CA3AF"
      }}>
        {/* **TODO:** Thay thế bằng component Chart (Biểu đồ nhiệt độ/lượng mưa theo giờ/ngày) */}
        Vùng giữ chỗ cho Biểu đồ Tương tác Nhiệt độ 5 Ngày (Sử dụng Chart.js/Recharts...)
      </div>

    </div>
  );
};

export default TodayHighlights;