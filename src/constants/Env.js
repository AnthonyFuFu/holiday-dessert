// 後端 server 基本位址
export const BACKEND_URL = 'http://localhost:8080'

// // 商品圖片資料夾前綴
// export const PRODUCT_IMAGE_PREFIX =
//   `${BACKEND_BASE_URL}/admin/upload/images/productPic/`

// // 前台靜態圖片（如果還有用到）
// export const FRONT_IMAGE_PREFIX =
//   `${BACKEND_BASE_URL}/front/images/`

export const API_PATHS = {
  // ===== 首頁相關 =====
  MAIN_PRODUCT_LIST:         '/getMainProductList',
  POPULAR_LIST:              '/getPopularList',
  NEW_ARRIVAL_LIST:          '/getNewArrivalList',
  COMMENT_LIST:              '/getCommentList',
  NEW_LIST:                  '/getNewList',
  SEND_FORM:                 '/form/sendForm',

  // ===== 會員相關 =====
  LOGOUT:                    '/front/logout',
  LOGIN:                     '/front/login',
  GOOGLE_LOGIN:              '/front/google/login',

  // ===== 註冊相關 =====
  REGISTER:                  '/member/register',
  CHECK_MEMBER_ACCOUNT_EMAIL:'/member/checkMemberAccountEmail',

  // ===== 重新寄送驗證信 =====
  RESEND_EMAIL:              '/member/reSendEmail',

  // ===== 商店（導覽列、商品、購物車、會員中心）=====
  SHOP_STATE:                '/shop/state',
  PRODUCTS:                  '/shop/products',
  CART_ADD:                  '/shop/cart/add',
  CART_UPDATE:               '/shop/cart/update',
  CART_REMOVE:               '/shop/cart/remove',
  CHECKOUT:                  '/shop/checkout',
  COUPONS:                   '/shop/coupons',
  ORDERS:                    '/shop/orders',
  PROFILE:                   '/shop/profile',
  PASSWORD:                  '/shop/password',

  // ===== 聊天室相關 =====
  CHAT_ROOM:                 '/getChatRoom',
  GET_MESSAGE_BY_MEM:        '/getMessageByMem',

  // ===== WebSocket =====
  SEND:                      '/app/chat/',
  END_POINT:                 '/ws-chat',
  SUBSCRIBE:                 '/topic/chat/',
  ERRORS:                    '/user/queue/errors',
};