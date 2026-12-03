export interface CartItem {
  cartItemId: string;
  quantity: number;
  price: number;
  title: string;
  thumbnail?: string;
}

export interface Cart{
    cartId: string;
    createAt: string;
    status: boolean;
    cartItems: CartItem[];
}

export interface CartDTO{
    username: string;
    createAt?: string;
}

export interface CreateCartItem{
  cartDto: CartDTO;
  bookName:string;
  quantity: number;
}

export interface UpdateCartItem extends CreateCartItem{
  cartItemId: string;
}