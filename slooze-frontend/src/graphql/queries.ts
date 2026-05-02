import { gql } from '@apollo/client';

export const LOGIN_MUTATION = gql`
  mutation Login($email: String!, $password: String!) {
    login(input: { email: $email, password: $password }) {
      token: accessToken
      user { id name email role country }
    }
  }
`;

export const REGISTER_MUTATION = gql`
  mutation Register($input: RegisterInput!) {
    register(input: $input) {
      token: accessToken
      user { id name email role country }
    }
  }
`;

export const GET_ME = gql`
  query Me {
    me { id name email role country }
  }
`;

export const GET_RESTAURANTS = gql`
  query GetRestaurants {
    restaurants {
      id name cuisine country imageUrl
    }
  }
`;

export const GET_RESTAURANT = gql`
  query GetRestaurant($id: String!) {
    restaurant(id: $id) {
      id name cuisine country imageUrl
      menuItems { id name price description category imageUrl }
    }
  }
`;

export const CREATE_ORDER_MUTATION = gql`
  mutation CreateOrder($input: CreateOrderInput!) {
    createOrder(input: $input) {
      id totalAmount status createdAt
    }
  }
`;

export const GET_MY_ORDERS = gql`
  query MyOrders {
    myOrders {
      id totalAmount status createdAt
      restaurant { name cuisine }
      items { quantity price menuItem { name } }
    }
  }
`;

export const GET_ORDER = gql`
  query GetOrder($id: String!) {
    order(id: $id) {
      id totalAmount status createdAt
      restaurant { name cuisine }
      items { quantity price menuItem { name } }
    }
  }
`;

export const CHECKOUT_MUTATION = gql`
  mutation Checkout($orderId: String!, $paymentMethodId: String!) {
    checkout(orderId: $orderId, paymentMethodId: $paymentMethodId) { id status }
  }
`;

export const CANCEL_ORDER_MUTATION = gql`
  mutation CancelOrder($orderId: String!) {
    cancelOrder(orderId: $orderId) { id status }
  }
`;

export const GET_PAYMENT_METHODS = gql`
  query PaymentMethods {
    paymentMethods {
      id type last4 isDefault holderName
    }
  }
`;

export const ADD_PAYMENT_METHOD_MUTATION = gql`
  mutation AddPaymentMethod($input: AddPaymentInput!) {
    addPaymentMethod(input: $input) {
      id type last4 isDefault holderName
    }
  }
`;

export const UPDATE_PAYMENT_METHOD_MUTATION = gql`
  mutation UpdatePaymentMethod($id: String!, $input: AddPaymentInput!) {
    updatePaymentMethod(id: $id, input: $input) {
      id type last4 isDefault holderName
    }
  }
`;

export const DELETE_PAYMENT_METHOD_MUTATION = gql`
  mutation DeletePaymentMethod($id: String!) {
    deletePaymentMethod(id: $id)
  }
`;
