const { GraphQLObjectType, GraphQLString, GraphQLInt, GraphQLList, GraphQLSchema, GraphQLID, GraphQLFloat } = require('graphql');
const Cart = require('../models/cart');
const Product = require('../models/product');

const CartItemType = new GraphQLObjectType({
  name: 'CartItem',
  fields: () => ({
    product: { type: GraphQLID },
    quantity: { type: GraphQLInt }
  })
});

const CartType = new GraphQLObjectType({
  name: 'Cart',
  fields: () => ({
    _id: { type: GraphQLID },
    userId: { type: GraphQLID },
    items: { type: new GraphQLList(CartItemType) }
  })
});

const RootQuery = new GraphQLObjectType({
  name: 'RootQueryType',
  fields: {
    cart: {
      type: CartType,
      args: { userId: { type: GraphQLID } },
      resolve(parent, args) {
        return Cart.findOne({ userId: args.userId });
      }
    }
  }
});

const Mutation = new GraphQLObjectType({
  name: 'Mutation',
  fields: {
    addToCart: {
      type: CartType,
      args: {
        userId: { type: GraphQLID },
        product: { type: GraphQLID },
        quantity: { type: GraphQLInt }
      },
      async resolve(parent, args) {
        let cart = await Cart.findOne({ userId: args.userId });
        if (!cart) {
          cart = new Cart({ userId: args.userId, items: [] });
        }
        const itemIndex = cart.items.findIndex(i => i.product.toString() === args.product);
        if (itemIndex > -1) {
          cart.items[itemIndex].quantity += args.quantity;
        } else {
          cart.items.push({ product: args.product, quantity: args.quantity });
        }
        await cart.save();
        return cart;
      }
    }
  }
});

module.exports = new GraphQLSchema({
  query: RootQuery,
  mutation: Mutation
});