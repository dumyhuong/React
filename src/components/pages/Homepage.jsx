const HomePage = () => {
    return (
        <div className="bg-gray-700 text-white w-full max-w-4xl mx-auto rounded-xl p-8 mt-10 shadow-2xl">
            <h2 className="text-4xl font-extrabold text-blue-400 mb-6 border-b border-gray-600 pb-3">
                Trang Chủ (Giới thiệu về tôi)
            </h2>

            <div className="space-y-6 text-lg">
                <p>
                    Chào mừng bạn đén với web của tôi! Bạn có thể gọi tôi là Du Hương, hiện tại tôi đang là sinh viên năm 4 theo học ở Trường Đại học Khoa Học Tự Nhiên.
                </p>
                <p>
                    Cũng như những người bạn đồng trang lứa khác, sở thích của tôi là đọc sách và chơi game. Đọc sách giúp tôi có thêm những thông tin cần biết.
                    Vì tôi là một yêu đồ ngọt nên châm ngôn sống của tôi là "Nếu buồn, hãy tự order cho mình một ly trà sữa. 40% hạnh phúc và 60% vui vẻ".
                </p>

                <h3 className="text-2xl font-semibold mt-8 text-gray-200">
                    Kỹ năng nổi bật:
                </h3>
                <ul className="list-disc list-inside ml-4 space-y-2 text-gray-300">
                    <li>React, Angular, JavaScript (ES6+) và TypeScript.</li>
                    <li>Thiết kế giao diện người dùng (UI/UX) và Styling (Tailwind CSS).</li>
                </ul>

                <p className="pt-4 text-sm text-gray-400 italic">
                    Đây chỉ là một ứng dụng giả định cho mục đích giới thiệu. Tôi hy vọng bạn thích trải nghiệm xem thời tiết ở đây!
                </p>
                <div className="text-center pt-8">
                    <img
                        src="https://placehold.co/400x150/10B981/FFFFFF?text=Developer+Working"
                        alt="Placeholder for developer working"
                        className="rounded-lg mx-auto shadow-xl"
                    />
                </div>
            </div>
        </div>
    );
};
export default HomePage;