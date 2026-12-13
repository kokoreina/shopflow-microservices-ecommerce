export const statusBadge = (status) =>
  ({ paid: 'Đã thu', pending: 'Đang chờ', failed: 'Thất bại' })[status] ||
  status;
