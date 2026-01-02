
import { AICharacter, Order, Task, Product, StudentScore } from './types';

export const MOCK_AI_CHARACTERS: AICharacter[] = [
  {
    id: '1',
    name: 'Sophie Assistant',
    role: 'Trợ lý hỗ trợ khách hàng thân thiện.',
    model: 'GPT-4',
    status: 'Active',
    avatar: 'https://picsum.photos/seed/sophie/100/100'
  },
  {
    id: '2',
    name: 'Code Master',
    role: 'Chuyên gia lập trình Python & JS.',
    model: 'Claude 3',
    status: 'Active',
    avatar: 'https://picsum.photos/seed/codemaster/100/100'
  },
  {
    id: '3',
    name: 'Marketing Guru',
    role: 'Viết content marketing sáng tạo.',
    model: 'GPT-3.5',
    status: 'Draft',
    avatar: 'https://picsum.photos/seed/marketing/100/100'
  },
  {
    id: '4',
    name: 'Data Analyst',
    role: 'Phân tích dữ liệu tài chính.',
    model: 'Gemini Pro',
    status: 'Active',
    avatar: 'https://picsum.photos/seed/data/100/100'
  }
];

export const MOCK_ORDERS: Order[] = [
  {
    id: '#ORD-7829',
    customer: 'Nguyễn Văn A',
    product: 'MacBook Pro M2',
    amount: '45.000.000đ',
    date: '24/10/2023',
    time: '14:30',
    status: 'Đang giao',
    paymentStatus: 'Đã thanh toán'
  },
  {
    id: '#ORD-7828',
    customer: 'Trần Thị B',
    product: 'iPhone 15 Pro Max',
    amount: '32.000.000đ',
    date: '24/10/2023',
    time: '09:15',
    status: 'Chờ xử lý',
    paymentStatus: 'Chờ thanh toán'
  },
  {
    id: '#ORD-7827',
    customer: 'Lê Văn C',
    product: 'Sony WH-1000XM5',
    amount: '8.500.000đ',
    date: '23/10/2023',
    time: '18:45',
    status: 'Hoàn thành',
    paymentStatus: 'Đã thanh toán'
  }
];

export const MOCK_TASKS: Task[] = [
  {
    id: '#TK-001',
    title: 'Thiết kế lại trang chủ Dashboard',
    dueDate: '24/10/2023',
    assignee: 'Trần Minh H.',
    assigneeAvatar: 'https://picsum.photos/seed/h/40/40',
    status: 'Đang làm',
    priority: 'Cao'
  },
  {
    id: '#TK-002',
    title: 'Cập nhật API báo cáo',
    dueDate: '20/10/2023',
    assignee: 'Nguyễn Lan A.',
    assigneeAvatar: 'https://picsum.photos/seed/a/40/40',
    status: 'Chờ duyệt',
    priority: 'Trung bình'
  },
  {
    id: '#TK-005',
    title: 'Tối ưu hóa Database',
    dueDate: '23/10/2023',
    assignee: 'Trần Minh H.',
    assigneeAvatar: 'https://picsum.photos/seed/h/40/40',
    status: 'Quá hạn',
    priority: 'Cao'
  }
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Áo Thun Nam Basic',
    sku: 'AT-2024-BLU',
    category: 'Áo thun',
    price: '250.000 ₫',
    originalPrice: '300.000 ₫',
    stock: 124,
    status: 'Còn hàng',
    image: 'https://picsum.photos/seed/shirt/100/100'
  },
  {
    id: '2',
    name: 'Giày Sneaker Sport',
    sku: 'SNK-WHT-42',
    category: 'Giày dép',
    price: '890.000 ₫',
    originalPrice: '1.100.000 ₫',
    stock: 0,
    status: 'Hết hàng',
    image: 'https://picsum.photos/seed/shoe/100/100'
  }
];

export const MOCK_SCORES: StudentScore[] = [
  { id: 'B19DCCN001', name: 'Nguyễn Văn A', avatar: 'https://picsum.photos/seed/s1/40/40', processScore: 8.5, finalScore: 7.0, totalScore: 7.6, status: 'Đạt' },
  { id: 'B19DCCN055', name: 'Trần Thị B', avatar: 'https://picsum.photos/seed/s2/40/40', processScore: 9.0, finalScore: 9.5, totalScore: 9.3, status: 'Đạt' },
  { id: 'B19DCCN102', name: 'Lê Văn C', avatar: 'https://picsum.photos/seed/s3/40/40', processScore: 4.0, finalScore: 3.5, totalScore: 3.7, status: 'Trượt' }
];

export const REVENUE_DATA = [
  { name: 'T2', value: 40 },
  { name: 'T3', value: 55 },
  { name: 'T4', value: 35 },
  { name: 'T5', value: 70 },
  { name: 'T6', value: 60 },
  { name: 'T7', value: 85 },
  { name: 'CN', value: 45 },
];
