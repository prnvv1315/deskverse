export interface Creator {
  username: string;
  name: string;
  verified: boolean;
  avatar: string;
  bio: string;
  followers: string;
  rating: number;
  avgSetupCost: string;
  mostSavedSetup: string;
  style: string;
  setupsCount: number;
}

export interface ProductSpecs {
  type?: string;
  backlight?: string;
  connectivity?: string;
  battery?: string;
  material?: string;
  adjustability?: string;
  warranty?: string;
  origin?: string;
  brightness?: string;
  colorTemp?: string;
  size?: string;
  resolution?: string;
  panelType?: string;
  ports?: string;
  polarPattern?: string;
  bitDepth?: string;
  features?: string;
  dimensions?: string;
  backing?: string;
  capacity?: string;
  power?: string;
  dac?: string;
  cabinet?: string;
  mounting?: string;
  length?: string;
  weight?: string;
  sensor?: string;
  curve?: string;
  refresh?: string;
  panel?: string;
  colors?: string;
  inputs?: string;
  feature?: string;
  charging?: string;
  adjusts?: string;
  [key: string]: string | undefined;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  rating: number;
  reviewsCount: number;
  image: string;
  specs: ProductSpecs;
  pros: string[];
  cons: string[];
  alternatives: string[];
}

export interface Review {
  id: number;
  author: string;
  rating: number;
  date: string;
  content: string;
}

export interface ReplyItem {
  id: number;
  author: string;
  isCreator?: boolean;
  avatar: string;
  date: string;
  text: string;
}

export interface DiscussionItem {
  id: number;
  author: string;
  avatar: string;
  date: string;
  text: string;
  replies: ReplyItem[];
}

export interface WorkspaceProductLink {
  id: string;
  isRequired: boolean;
}

export interface Workspace {
  id: string;
  title: string;
  creator: string; // references Creator.username
  image: string;
  description: string;
  roomStyle: string;
  difficulty: string;
  bestFor: string[];
  rating: number;
  recreations: number;
  bundleSavings: number;
  estDelivery: string;
  likes: number;
  saves: number;
  bundleAvailable: boolean;
  exactMatch: boolean;
  productsList: WorkspaceProductLink[];
  story: string;
  reviews: Review[];
  discussion: DiscussionItem[];
}

export interface CartItem {
  product: Product;
  isRequired: boolean;
  quantity: number;
}

export interface AppState {
  cart: CartItem[];
  savedSetups: string[]; // array of workspace IDs
  followingCreators: string[]; // array of creator usernames
  toasts: ToastMessage[];
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
  duration?: number;
}
