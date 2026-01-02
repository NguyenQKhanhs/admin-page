
export enum View {
  OVERVIEW = 'overview',
  AI_CHARACTERS = 'ai_characters',
  ORDERS = 'orders',
  PRODUCTS = 'products',
  TASKS = 'tasks',
  GRADES = 'grades',
  USERS = 'users',
  SETTINGS = 'settings'
}

export interface StatCardProps {
  label: string;
  value: string;
  trend?: string;
  isTrendUp?: boolean;
  icon: string;
  colorClass: string;
}

export interface AICharacter {
  id: string;
  name: string;
  role: string;
  model: string;
  status: 'Active' | 'Draft';
  avatar: string;
}

export interface Order {
  id: string;
  customer: string;
  customerAvatar?: string;
  product: string;
  amount: string;
  date: string;
  time: string;
  status: 'Hoàn thành' | 'Chờ xử lý' | 'Đang giao' | 'Hoàn tiền';
  paymentStatus: 'Đã thanh toán' | 'Chờ thanh toán' | 'Hoàn tiền';
}

export interface Task {
  id: string;
  title: string;
  dueDate: string;
  assignee: string;
  assigneeAvatar: string;
  status: 'Đang làm' | 'Chờ duyệt' | 'Hoàn thành' | 'Mới tạo' | 'Quá hạn';
  priority: 'Cao' | 'Trung bình' | 'Thấp';
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: string;
  originalPrice?: string;
  stock: number;
  status: 'Còn hàng' | 'Sắp hết' | 'Hết hàng';
  image: string;
}

export interface StudentScore {
  id: string;
  name: string;
  avatar: string;
  processScore: number;
  finalScore: number;
  totalScore: number;
  status: 'Đạt' | 'Trượt';
}
