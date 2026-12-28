import { GraphQLBoolean, GraphQLInt, GraphQLObjectType, GraphQLString , } from "graphql";

export const GraphQLUserType = new GraphQLObjectType({
  name: 'UserQuery',
 fields:{
    id: { type: GraphQLString },
    UserName: { type: GraphQLString },
    email: { type: GraphQLString },
    password: { type: GraphQLString },
    age: { type: GraphQLInt },
    isVerified: { type: GraphQLBoolean },

 }

})