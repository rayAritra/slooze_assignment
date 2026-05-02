import { gql } from '@apollo/client';

export const LOGIN_MUTATION = gql`
  mutation Login($email: String!, $password: String!) {
    login(input: { email: $email, password: $password }) {
      token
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
      id name cuisine country
      menuItems { id name price description }
    }
  }
`;

export const GET_RESTAURANT = gql`
  query GetRestaurant($id: String!) {
    restaurant(id: $id) {
      id name cuisine country
      menuItems { id name price description }
    }
  }
`;

export const CREATE_ORDER = gql`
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

export const CHECKOUT_ORDER = gql`
  mutation CheckoutOrder($orderId: String!) {
    checkoutOrder(orderId: $orderId) { id status }
  }
`;

export const CANCEL_ORDER = gql`
  mutation CancelOrder($orderId: String!) {
    cancelOrder(orderId: $orderId) { id status }
  }
`;

export const ADD_PAYMENT_METHOD = gql`
  mutation AddPaymentMethod($input: AddPaymentInput!) {
    addPaymentMethod(input: $input) {
      id type last4 isDefault
    }
  }
`;

export const GET_PAYMENT_METHODS = gql`
  query MyPaymentMethods {
    myPaymentMethods {
      id type last4 isDefault
    }
  }
`;
