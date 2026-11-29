import React, { useState, useEffect } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { ConsultationContext, ConsultationSubmission } from '../types';

interface ConsultationModalProps {
  isOpen: boolean;
  context: ConsultationContext | null;
  onClose: () => void;
  onSubmit: (submission: Omit<ConsultationSubmission, 'id' | 'createdAt'>) => void;
  onViewAllSubmissions: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  context,
  onClose,
  onSubmit,
  onViewAllSubmissions,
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
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setErrorMsg('');
      if (context) {
        setServiceType(context.serviceType);
        setSubjectTitle(context.subjectTitle);
        setNotes(context.estimatedSummary ? `Thông số tham khảo: ${context.estimatedSummary}` : '');
      }
    }
  }, [isOpen, context]);

  if (!isOpen) return null;

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      setErrorMsg('Vui lòng nhập họ và tên của quý khách.');
      return;
    }
    if (!/^[0-9+\s()-]{8,15}$/.test(trimmedPhone)) {
      setErrorMsg('Số điện thoại chưa đúng định dạng (8–15 chữ số).');
      return;
    }
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Địa chỉ email chưa hợp lệ.');
      return;
    }

    onSubmit({
      fullName: trimmedName,
      phone: trimmedPhone,
      email: trimmedEmail || 'Không cung cấp',
      serviceType,
      subjectTitle: subjectTitle.trim() || 'Tư vấn hành trình theo yêu cầu',
      departureDate: departureDate || 'Linh hoạt',
      travelersCount,
      notes: notes.trim(),
    });
    setSubmitted(true);
    setErrorMsg('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consult-modal-title"
    >
      <div className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto border border-[#1C1917]/15 bg-[#FBF9F5] p-6 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng cửa sổ tư vấn"
          className="absolute right-5 top-5 flex h-9 w-9 cursor-pointer items-center justify-center border border-[#1C1917]/15 text-[#57534E] hover:text-[#1C1917]"
        >
          <X className="h-4 w-4" />
        </button>

        {!submitted ? (
          <>
            <p className="text-xs font-medium uppercase tracking-widest text-[#7C2D12]">
              Yêu cầu tư vấn riêng
            </p>
            <h2
              id="consult-modal-title"
              className="mt-1 font-editorial text-2xl font-semibold text-[#1C1917] sm:text-3xl"
            >
              Đặt lịch thiết kế hành trình
            </h2>
            <p className="mt-2 text-sm text-[#57534E]">
              Chuyên viên Vân Du Atelier sẽ phản hồi lịch trình và báo giá chi tiết trong vòng 30 phút làm việc.
            </p>

            <form onSubmit={handleFormSubmit} className="mt-6 space-y-4">
              {errorMsg && (
                <div className="border border-[#991B1B]/30 bg-[#FEF2F2] px-4 py-3 text-xs text-[#991B1B]">
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-[#1C1917]">
                    Họ và tên *
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Nguyễn Minh Anh"
                    className="mt-1.5 w-full border border-[#1C1917]/20 bg-white px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#1E3A8A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1C1917]">
                    Số điện thoại *
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="090 123 4567"
                    className="mt-1.5 w-full border border-[#1C1917]/20 bg-white px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#1E3A8A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-[#1C1917]">
                    Email liên hệ
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="minhanh@email.com"
                    className="mt-1.5 w-full border border-[#1C1917]/20 bg-white px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#1E3A8A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1C1917]">
                    Nhóm dịch vụ quan tâm
                  </label>
                  <select
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="mt-1.5 w-full border border-[#1C1917]/20 bg-white px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#1E3A8A] focus:outline-none"
                  >
                    <option value="Tour du lịch">Tour du lịch trong &amp; ngoài nước</option>
                    <option value="Vé máy bay">Đặt vé máy bay</option>
                    <option value="Khách sạn & Resort">Đặt khách sạn &amp; resort</option>
                    <option value="Bảo hiểm du lịch">Bảo hiểm du lịch</option>
                    <option value="Trọn gói theo yêu cầu">Thiết kế hành trình trọn gói</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#1C1917]">
                  Hành trình / Gói dịch vụ cụ thể
                </label>
                <input
                  type="text"
                  value={subjectTitle}
                  onChange={(e) => setSubjectTitle(e.target.value)}
                  placeholder="Ví dụ: Tour Kyoto 6N5Đ hoặc Bảo hiểm Schengen 2 người"
                  className="mt-1.5 w-full border border-[#1C1917]/20 bg-white px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#1E3A8A] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-[#1C1917]">
                    Ngày khởi hành dự kiến
                  </label>
                  <input
                    type="date"
                    value={departureDate}
                    onChange={(e) => setDepartureDate(e.target.value)}
                    className="mt-1.5 w-full border border-[#1C1917]/20 bg-white px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#1E3A8A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1C1917]">
                    Số lượng khách
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={40}
                    value={travelersCount}
                    onChange={(e) => setTravelersCount(Math.max(1, Number(e.target.value) || 1))}
                    className="mt-1.5 w-full border border-[#1C1917]/20 bg-white px-3.5 py-2.5 text-sm text-[#1C1917] tabular-nums focus:border-[#1E3A8A] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#1C1917]">
                  Ghi chú thêm (nếu có)
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Yêu cầu hạng phòng, suất ăn đặc biệt, hỗ trợ visa..."
                  className="mt-1.5 w-full border border-[#1C1917]/20 bg-white px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#1E3A8A] focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 border-t border-[#1C1917]/10 pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="cursor-pointer border border-[#1C1917]/20 px-4 py-2 text-sm font-medium text-[#1C1917] hover:bg-[#F2EFE9]"
                >
                  Đóng
                </button>
                <button
                  type="submit"
                  className="cursor-pointer bg-[#1E3A8A] px-5 py-2 text-sm font-medium text-white hover:bg-[#172B69]"
                >
                  Gửi yêu cầu tư vấn
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="py-6 text-center">
            <CheckCircle2 className="mx-auto h-11 w-11 text-[#15803D]" />
            <h3 className="mt-4 font-editorial text-2xl font-semibold text-[#1C1917]">
              Đã tiếp nhận yêu cầu của quý khách
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#57534E]">
              Thông tin tư vấn cho <span className="font-medium text-[#1C1917]">{subjectTitle || serviceType}</span> đã được ghi nhận. Quý khách có thể xem lại danh sách yêu cầu tại trang Liên hệ.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onViewAllSubmissions();
                }}
                className="cursor-pointer border border-[#1C1917]/20 px-4 py-2 text-sm font-medium text-[#1C1917] hover:bg-[#F2EFE9]"
              >
                Xem lịch sử yêu cầu
              </button>
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer bg-[#1E3A8A] px-5 py-2 text-sm font-medium text-white hover:bg-[#172B69]"
              >
                Tiếp tục khám phá
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
