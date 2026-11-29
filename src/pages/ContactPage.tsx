import React, { useState } from 'react';
import { CheckCircle2, MapPin, Phone, Clock, Trash2 } from 'lucide-react';
import { ConsultationSubmission } from '../types';

interface ContactPageProps {
  submissions: ConsultationSubmission[];
  onSubmit: (submission: Omit<ConsultationSubmission, 'id' | 'createdAt'>) => void;
  onClearHistory: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  submissions,
  onSubmit,
  onClearHistory,
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [serviceType, setServiceType] = useState('Tour du lịch');
  const [subjectTitle, setSubjectTitle] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [travelersCount, setTravelersCount] = useState(2);
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [justSubmitted, setJustSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      setErrorMsg('Vui lòng nhập họ và tên liên hệ.');
      return;
    }
    if (!/^[0-9+\s()-]{8,15}$/.test(trimmedPhone)) {
      setErrorMsg('Vui lòng nhập số điện thoại hợp lệ (8–15 chữ số).');
      return;
    }
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Địa chỉ email chưa đúng định dạng.');
      return;
    }

    onSubmit({
      fullName: trimmedName,
      phone: trimmedPhone,
      email: trimmedEmail || 'Không cung cấp',
      serviceType,
      subjectTitle: subjectTitle.trim() || 'Tư vấn hành trình & báo giá chi tiết',
      departureDate: departureDate || 'Linh hoạt',
      travelersCount,
      notes: notes.trim(),
    });

    setFullName('');
    setPhone('');
    setEmail('');
    setSubjectTitle('');
    setDepartureDate('');
    setTravelersCount(2);
    setNotes('');
    setErrorMsg('');
    setJustSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
      {/* Masthead */}
      <div className="border-b border-[#1C1917]/12 pb-8">
        <p className="text-xs font-medium uppercase tracking-widest text-[#7C2D12]">
          Trang 05 · Kết nối Chuyên viên
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold text-[#1C1917] sm:text-5xl">
          Liên hệ &amp; Đặt lịch Tư vấn
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#57534E]">
          Trao đổi trực tiếp cùng chuyên viên tư vấn hành trình, giữ chỗ vé máy bay, khách sạn hoặc cấp chứng nhận bảo hiểm du lịch tại Hà Nội và TP. Hồ Chí Minh.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left: Direct Consultation Form */}
        <div className="border border-[#1C1917]/12 bg-white p-6 sm:p-8 lg:col-span-7">
          <h2 className="font-editorial text-2xl font-semibold text-[#1C1917]">
            Gửi yêu cầu tư vấn trực tiếp
          </h2>
          <p className="mt-1.5 text-xs text-[#57534E]">
            Mọi yêu cầu được lưu lại ngay bên cột phải để quý khách tiện đối chiếu.
          </p>

          {justSubmitted && (
            <div className="mt-5 flex items-start gap-3 border border-[#15803D]/30 bg-[#F0FDF4] p-4 text-xs text-[#166534]">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              <div>
                <p className="font-semibold">Đã ghi nhận yêu cầu tư vấn thành công</p>
                <p className="mt-0.5">
                  Chuyên viên phụ trách tuyến điểm sẽ liên hệ xác nhận trong vòng 30 phút làm việc.
                </p>
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="mt-5 border border-[#991B1B]/30 bg-[#FEF2F2] p-3.5 text-xs text-[#991B1B]">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-[#1C1917]">Họ và tên *</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Phạm Hoàng Anh"
                  className="mt-1.5 w-full border border-[#1C1917]/20 bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#1E3A8A] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#1C1917]">Số điện thoại *</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="091 234 5678"
                  className="mt-1.5 w-full border border-[#1C1917]/20 bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#1E3A8A] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-[#1C1917]">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="hoanganh@email.com"
                  className="mt-1.5 w-full border border-[#1C1917]/20 bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#1E3A8A] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#1C1917]">Dịch vụ cần tư vấn</label>
                <select
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="mt-1.5 w-full border border-[#1C1917]/20 bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#1E3A8A] focus:outline-none"
                >
                  <option value="Tour du lịch">Tour du lịch trong &amp; ngoài nước</option>
                  <option value="Vé máy bay">Đặt vé máy bay</option>
                  <option value="Khách sạn & Resort">Đặt khách sạn &amp; resort</option>
                  <option value="Bảo hiểm du lịch">Bảo hiểm du lịch</option>
                  <option value="Trọn gói theo yêu cầu">Thiết kế hành trình riêng</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#1C1917]">
                Điểm đến hoặc yêu cầu cụ thể
              </label>
              <input
                type="text"
                value={subjectTitle}
                onChange={(e) => setSubjectTitle(e.target.value)}
                placeholder="Ví dụ: Tour Nhật Bản 6N5Đ tháng 12 hoặc Bảo hiểm Schengen"
                className="mt-1.5 w-full border border-[#1C1917]/20 bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#1E3A8A] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-[#1C1917]">Ngày dự kiến đi</label>
                <input
                  type="date"
                  value={departureDate}
                  onChange={(e) => setDepartureDate(e.target.value)}
                  className="mt-1.5 w-full border border-[#1C1917]/20 bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#1E3A8A] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#1C1917]">Số lượng khách</label>
                <input
                  type="number"
                  min={1}
                  max={50}
                  value={travelersCount}
                  onChange={(e) => setTravelersCount(Math.max(1, Number(e.target.value) || 1))}
                  className="mt-1.5 w-full border border-[#1C1917]/20 bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#1C1917] tabular-nums focus:border-[#1E3A8A] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#1C1917]">Ghi chú thêm</label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Nhu cầu phòng gia đình, hỗ trợ hồ sơ visa, đón tiễn sân bay..."
                className="mt-1.5 w-full border border-[#1C1917]/20 bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#1E3A8A] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full cursor-pointer bg-[#1E3A8A] px-6 py-3 text-sm font-medium text-white hover:bg-[#172B69]"
            >
              Gửi yêu cầu tư vấn
            </button>
          </form>
        </div>

        {/* Right: Offices & Submission History */}
        <div className="space-y-8 lg:col-span-5">
          <div className="border border-[#1C1917]/12 bg-[#F2EFE9]/70 p-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#7C2D12]">
              Hệ thống Văn phòng
            </p>
            <div className="mt-4 space-y-5 text-sm">
              <div>
                <p className="flex items-center gap-2 font-semibold text-[#1C1917]">
                  <MapPin className="h-4 w-4 text-[#1E3A8A]" /> Văn phòng Hà Nội
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                  Số 28 Phan Chu Trinh, Phường Tràng Tiền, Quận Hoàn Kiếm, Hà Nội
                </p>
              </div>
              <div>
                <p className="flex items-center gap-2 font-semibold text-[#1C1917]">
                  <MapPin className="h-4 w-4 text-[#1E3A8A]" /> Văn phòng TP. Hồ Chí Minh
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                  Tầng 4, Số 114 Pasteur, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh
                </p>
              </div>
              <div className="border-t border-[#1C1917]/10 pt-4 text-xs text-[#57534E] space-y-2">
                <p className="flex items-center gap-2 font-mono text-[#1C1917] tabular-nums">
                  <Phone className="h-3.5 w-3.5 text-[#1E3A8A]" /> 1900 6828 · (+84) 24 3928 8868
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-[#1E3A8A]" /> Thứ 2 – Thứ 7: 08:30 – 19:00
                </p>
              </div>
            </div>
          </div>

          {/* Saved Submissions History */}
          <div className="border border-[#1C1917]/12 bg-white p-6">
            <div className="flex items-center justify-between gap-2 border-b border-[#1C1917]/10 pb-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#57534E]">
                  Yêu cầu tư vấn vừa gửi
                </p>
              </div>
              {submissions.length > 0 && (
                <button
                  type="button"
                  onClick={onClearHistory}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs text-[#57534E] hover:text-[#991B1B]"
                >
                  <Trash2 className="h-3 w-3" /> Xóa lịch sử
                </button>
              )}
            </div>

            {submissions.length === 0 ? (
              <p className="mt-4 text-xs leading-relaxed text-[#57534E]">
                Chưa có yêu cầu nào được gửi trong phiên làm việc này. Khi quý khách gửi tư vấn từ bất kỳ trang Tour, Vé máy bay, Khách sạn hoặc Bảo hiểm, thông tin sẽ xuất hiện tại đây.
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-[#1C1917]/10">
                {submissions.map((sub) => (
                  <li key={sub.id} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#1E3A8A]">{sub.serviceType}</span>
                      <span className="font-mono text-[11px] text-[#57534E] tabular-nums">
                        {sub.createdAt}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-[#1C1917]">{sub.subjectTitle}</p>
                    <p className="mt-1 text-xs text-[#57534E]">
                      {sub.fullName} · {sub.phone} · {sub.travelersCount} khách · Khởi hành: {sub.departureDate}
                    </p>
                    {sub.notes && (
                      <p className="mt-1 text-xs italic text-[#57534E]">{sub.notes}</p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
